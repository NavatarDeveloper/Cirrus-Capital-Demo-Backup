import { LightningElement, wire, track, api } from 'lwc';
import { CurrentPageReference } from'lightning/navigation';
import { NavigationMixin } from 'lightning/navigation';
import Capstone_Partners_BPO	 from '@salesforce/resourceUrl/Capstone_Partners_BPO';

export default class Global_search_HF extends  NavigationMixin(LightningElement) {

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
    isSecuritiesClick = false;
    isDataTableInteractions = false;
    isDataTableonReferencedAccountsClick = false;
    isDataTableReferenceContactClick = false;
    isCompanyTable=false;
    isDataTableClipClick = false;
    isDataTableThemeClick = false;
    isIdeasClick=false;
    isFilesClick=false;
    isDefaultPageResult=true;
    isResearchResult=false;
    isClipsClick = false;
    isInvestorsTable=false;
    isConsultantsTable=false;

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
        this.isConsultantsTable=false;
        this.isInvestorsTable=false;
        this.resultText='Banks';
        this.isDataTable = false;
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isSecuritiesClick = false;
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
        this.isIdeasClick=false;
        this.isFilesClick=false;
        this.isClipsClick = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onAllClick(){
        this.isDeafultGrid = true;
        this.isConsultantsTable=false;
        this.isInvestorsTable=false;
        this.isCompanyTable=false;
        this.resultText='All';
        this.isDataTable = false;
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isSecuritiesClick = false;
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
        this.isIdeasClick=false;
        this.isFilesClick=false;
        this.isClipsClick = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onInteractionsClick(){
        const element = this.template.querySelector('[data-id="interactions_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.isDataTableInteractions = true;
        this.isConsultantsTable=false;
        this.isInvestorsTable=false;
        this.isDataTableContactClick = false;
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
        this.isSecuritiesClick = false;
        this.isDataTableThemeClick = false;
        this.isDataTableClipClick = false;
        this.isDeafultGrid = false;
        this.isDataTableFilesClick = false;
        this.isIdeasClick=false;
        this.isFilesClick=false;
        this.isClipsClick = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }


    onContactClick(){
        const element = this.template.querySelector('[data-id="contact_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.isDataTableContactClick = true;
        this.isConsultantsTable=false;
        this.isInvestorsTable=false;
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
        this.isSecuritiesClick = false;
        this.isDataTableInteractions = false;
        this.isDataTableThemeClick = false;
        this.isDataTableClipClick = false;
        this.isDeafultGrid = false;
        this.isDataTableFilesClick = false;
        this.isIdeasClick=false;
        this.isFilesClick=false;
        this.isClipsClick = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onSecuritiesClick(){
        const element = this.template.querySelector('[data-id="securities_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.isSecuritiesClick = true;
        this.isConsultantsTable=false;
        this.isInvestorsTable=false;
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
        this.isIdeasClick=false;
        this.isFilesClick=false;
        this.isClipsClick = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onReferencedAccounts(){
        const element = this.template.querySelector('[data-id="referencedAccounts_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.isDataTableonReferencedAccountsClick = true;
        this.isConsultantsTable=false;
        this.isInvestorsTable=false;
        this.isDataTableReferenceContactClick = false;
        this.isSecuritiesClick = false;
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
        this.isIdeasClick=false;
        this.isFilesClick=false;
        this.isClipsClick = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);

    }
    //isDataTableReferenceContactClick = false;

    onIdeasClick(){
        const element = this.template.querySelector('[data-id="ideas_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.resultText='clips';
        this.isDataTableClipClick = false;
        this.isIdeasClick=true;
        this.isConsultantsTable=false;
        this.isInvestorsTable=false;
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isSecuritiesClick = false;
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
        //this.isIdeasClick=false;
        this.isFilesClick=false;
        this.isClipsClick = false;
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
        this.isClipsClick=true;
        this.isConsultantsTable=false;
        this.isInvestorsTable=false;
        this.isDataTableInteractions = false;
        this.isPreviewIamge = false;
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isSecuritiesClick = false;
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
        this.isIdeasClick = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }


    onFilesClick(){
        const element = this.template.querySelector('[data-id="files_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        // this.isPreviewIamge = false;
        this.resultText='Files';
        this.isIdeasClick=false;
        this.isFilesClick=true;
        this.isConsultantsTable=false;
        this.isInvestorsTable=false;
        this.isClipsClick = false;
        this.isDataTableInteractions = false;
        this.isPreviewIamge = false;
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isSecuritiesClick = false;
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

    onInvestorsClcik(){
        const element = this.template.querySelector('[data-id="investors_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.isInvestorsTable=true;
        this.isConsultantsTable=false;
        this.resultText='Investors';
        this.isDataTable = false;
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isSecuritiesClick = false;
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
        this.isIdeasClick=false;
        this.isFilesClick=false;
        this.isClipsClick = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onConsultantsClcik(){
        const element = this.template.querySelector('[data-id="consultants_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.isConsultantsTable=true;
        this.isInvestorsTable=false;
        this.resultText='Investors';
        this.isDataTable = false;
        this.isDataTableReferenceContactClick = false;
        this.isDataTableonReferencedAccountsClick = false;
        this.isSecuritiesClick = false;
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
        this.isIdeasClick=false;
        this.isFilesClick=false;
        this.isClipsClick = false;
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
        { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true, initialWidth:180,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button', initialWidth:150, hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        { label: 'Interaction Notes', fieldName: 'interactionNotesUrl', type: 'button', hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},
    ];
 //Data Table
 companyDataMain = [
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "IG Group",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Michele Chandler ",
        "relationshipOwnerUrl": "www.google.com",
        "addTierType": "1",
        "addTierUrl": "www.google.com",
        "interactionNotesType": "IG Group highlights the potential of investing in GreenTech Innovations Ltd. Options, citing their innovative approach to sustainable technology and the growth potential in green markets.",
        "interactionNotesUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "Goldman Sachs Group",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Lauren Murphy",
        "relationshipOwnerUrl": "www.google.com",
        "addTierType": "3",
        "addTierUrl": "www.google.com",
        "interactionNotesType": "Goldman Sachs pitches Diamondback Energy Inc. as a prime candidate for investment, emphasizing its strategic shifts towards sustainable practices and solid market positioning in the energy sector.",
        "interactionNotesUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "Morgan Stanley",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Christine Wilkinson",
        "relationshipOwnerUrl": "www.google.com",
        "addTierType": "2",
        "addTierUrl": "www.google.com",
        "interactionNotesType": "Morgan Stanley advocates for AquaPure Waters Inc., pointing out the increasing global demand for clean water solutions and the company's strong foothold in the industry.",
        "interactionNotesUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "J.P. Morgan",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Richard Fisher",
        "relationshipOwnerUrl": "www.google.com",
        "addTierType": "1",
        "addTierUrl": "www.google.com",
        "interactionNotesType": "J.P. Morgan suggests an investment in BioFuture Healthcare Convertible Bonds, focusing on their potential high yield and contribution to advancing critical healthcare innovations.",
        "interactionNotesUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "Credit Suisse",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Mark Stanley",
        "relationshipOwnerUrl": "www.google.com",
        "addTierType": "4",
        "addTierUrl": "www.google.com",
        "interactionNotesType": "Credit Suisse recommends EcoBuild Construction Co. Distressed Debt as an opportunity to capitalize on the booming demand for sustainable building solutions at a discounted investment cost.",
        "interactionNotesUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "Bank of America (Equity Prime Brokerage Business)",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Leonardo Meza",
        "relationshipOwnerUrl": "www.google.com",
        "addTierType": "2",
        "addTierUrl": "www.google.com",
        "interactionNotesType": "Bank of America presents an opportunity to invest in First Energy Corp, highlighting its stable returns in the utility sector and ongoing transitions to more sustainable energy sources.",
        "interactionNotesUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "UBS",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Richard Fisher ",
        "relationshipOwnerUrl": "www.google.com",
        "addTierType": "1",
        "addTierUrl": "www.google.com",
        "interactionNotesType": "UBS proposes investing in NorthWind Energy Corp., emphasizing its leadership in renewable energy and potential for long-term growth in the wind energy market.",
        "interactionNotesUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "Bnp Paribas Prime Brokerage International",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Lauren Murphy ",
        "relationshipOwnerUrl": "www.google.com",
        "addTierType": "4",
        "addTierUrl": "www.google.com",
        "interactionNotesType": "BNP Paribas pitches Petroleos Mexicanos, focusing on its vast oil reserves and recent strides towards incorporating renewable energy sources into its operations.",
        "interactionNotesUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "Barclays",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Christine Wilkinson",
        "relationshipOwnerUrl": "www.google.com",
        "addTierType": "5",
        "addTierUrl": "www.google.com",
        "interactionNotesType": "Barclays focuses on the potential of GreenTech Innovations Ltd. Options again, underlining the firm's cutting-edge technologies in the clean tech space and their alignment with global sustainability goals.",
        "interactionNotesUrl": "www.google.com",
        "lognote": "Log Notes"
    }
];

companyData = [
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "IG Group",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Michele Chandler ",
        "relationshipOwnerUrl": "www.google.com",
        "addTierType": "1",
        "addTierUrl": "www.google.com",
        "interactionNotesType": "IG Group highlights the potential of investing in GreenTech Innovations Ltd. Options, citing their innovative approach to sustainable technology and the growth potential in green markets.",
        "interactionNotesUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "Goldman Sachs Group",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Lauren Murphy",
        "relationshipOwnerUrl": "www.google.com",
        "addTierType": "3",
        "addTierUrl": "www.google.com",
        "interactionNotesType": "Goldman Sachs pitches Diamondback Energy Inc. as a prime candidate for investment, emphasizing its strategic shifts towards sustainable practices and solid market positioning in the energy sector.",
        "interactionNotesUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "Morgan Stanley",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Christine Wilkinson",
        "relationshipOwnerUrl": "www.google.com",
        "addTierType": "2",
        "addTierUrl": "www.google.com",
        "interactionNotesType": "Morgan Stanley advocates for AquaPure Waters Inc., pointing out the increasing global demand for clean water solutions and the company's strong foothold in the industry.",
        "interactionNotesUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "J.P. Morgan",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Richard Fisher",
        "relationshipOwnerUrl": "www.google.com",
        "addTierType": "1",
        "addTierUrl": "www.google.com",
        "interactionNotesType": "J.P. Morgan suggests an investment in BioFuture Healthcare Convertible Bonds, focusing on their potential high yield and contribution to advancing critical healthcare innovations.",
        "interactionNotesUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "Credit Suisse",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Mark Stanley",
        "relationshipOwnerUrl": "www.google.com",
        "addTierType": "4",
        "addTierUrl": "www.google.com",
        "interactionNotesType": "Credit Suisse recommends EcoBuild Construction Co. Distressed Debt as an opportunity to capitalize on the booming demand for sustainable building solutions at a discounted investment cost.",
        "interactionNotesUrl": "www.google.com",
        "lognote": "Log Notes"
    }
];


investorsDataMain = [
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "Maryland State Retirement and Pension System",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Mark Stanley",
        "relationshipOwnerUrl": "www.google.com",
        "entityType1": "Public Pension",
        "lastInteractionDate": "10/19/2022",
        "lastInteractionDateUrl": "www.google.com",
        "interactionNotesType": "From: rlozano@cirruscapitals.com To: dcollinger@ssi.com Cc: lmurphy@cirruscapitals.com ; tpaiva@tlk.com Hi Del Collinger, Very happy to catch on these topics. Are you free on Monday? My schedule is relatively flexible that day - please suggest a time that works for you. Thank you, Del Robert Lozano Partner, Cirrus Capital",
        "interactionNotesUrl": "www.google.com",
        "addedToThemeOn": "11/10/2022",
        "addedToThemeOnUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "California State Teachers' Retirement System",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Michele Chandler",
        "relationshipOwnerUrl": "www.google.com",
        "entityType1": "Public Pension",
        "lastInteractionDate": "01/10/2023",
        "lastInteractionDateUrl": "www.google.com",
        "interactionNotesType": "Had a productive call with Margot at CalSTRS team\n\nMain discussion points:\n\n• We discussed Cirrus IR Fund III performance\n• We then discussed their possible commitment to Cirrus IR Fund IV\nMargot was happy with the performance of Fund III while had some concerns that there was too much exposure to the renewables sector.\n\nWe then discussed their commitment to Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they’ve finished reviewing the first set of documents. Margot they they’re getting close to their allocation limits for private equity and needs to decide how much they can commit.\n\nThe meeting ran over – most likely they will schedule a follow up next month",
        "interactionNotesUrl": "www.google.com",
        "addedToThemeOn": "11/10/2022",
        "addedToThemeOnUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "Dartmouth College Endowment",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Leonardo Meza",
        "relationshipOwnerUrl": "www.google.com",
        "entityType1": "Endowment",
        "lastInteractionDate": "09/15/2022",
        "lastInteractionDateUrl": "www.google.com",
        "interactionNotesType": "Met with Tracy to discuss our overall performance. Spent the first half of the meeting discussing our portfolio and investment pipeline. She was quite interested in the kind of companies we are targeting, especially in energy and renewables. She said that they are bring on a new investment officer focused on direct investments. I mentioned Polyzen and Cisive as examples of two innovating companies.",
        "interactionNotesUrl": "www.google.com",
        "addedToThemeOn": "11/10/2022",
        "addedToThemeOnUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "New Orleans Fire Fighters' Pension and Relief Fund",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Richard Fisher",
        "relationshipOwnerUrl": "www.google.com",
        "entityType1": "Public Pension",
        "lastInteractionDate": "07/15/2022",
        "lastInteractionDateUrl": "www.google.com",
        "interactionNotesType": "From: lmurphy@cirruscapitals.com To: dstreiler@accusitesurgical.com Darren, Do you have time next week to discuss a divestiture opportunity from Corporate Call Centre? Thanks, Rob Robert Lozano Partner, Cirrus Capital",
        "interactionNotesUrl": "www.google.com",
        "addedToThemeOn": "11/10/2022",
        "addedToThemeOnUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "Hardymon Family",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Laruen Murphy",
        "relationshipOwnerUrl": "www.google.com",
        "entityType1": "Family Office",
        "lastInteractionDate": "11/08/2022",
        "lastInteractionDateUrl": "www.google.com",
        "interactionNotesType": "Met with Michael and Tiffany. The agenda was to discuss the following co-investment opportunities:\n- Senture\n- Aksia\n- Fund IV\n\nThey defintely want to move ahead with Senture but are not sure about the Aksia investment. We ran out of time to discuss Fund IV and this will need to be rescheduled. Interestingly Margot mentioned that they will be looking at ESG investments soon",
        "interactionNotesUrl": "www.google.com",
        "addedToThemeOn": "11/10/2022",
        "addedToThemeOnUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "North Carolina Retirement Systems",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Christine Wilkinson",
        "relationshipOwnerUrl": "www.google.com",
        "entityType1": "Public Pension",
        "lastInteractionDate": "08/11/2022",
        "lastInteractionDateUrl": "www.google.com",
        "interactionNotesType": "",
        "interactionNotesUrl": "www.google.com",
        "addedToThemeOn": "11/10/2022",
        "addedToThemeOnUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "Ohio Police & Fire Pension Fund",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Robert Lozano",
        "relationshipOwnerUrl": "www.google.com",
        "entityType1": "Public Pension",
        "lastInteractionDate": "10/20/2022",
        "lastInteractionDateUrl": "www.google.com",
        "interactionNotesType": "",
        "interactionNotesUrl": "www.google.com",
        "addedToThemeOn": "11/10/2022",
        "addedToThemeOnUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "David Rowe",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Mark Stanley",
        "relationshipOwnerUrl": "www.google.com",
        "entityType1": "High Net Worth",
        "lastInteractionDate": "08/31/2022",
        "lastInteractionDateUrl": "www.google.com",
        "interactionNotesType": "",
        "interactionNotesUrl": "www.google.com",
        "addedToThemeOn": "11/10/2022",
        "addedToThemeOnUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "Texas Tech University System Endowment",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Michele Chandler",
        "relationshipOwnerUrl": "www.google.com",
        "entityType1": "Endowment",
        "lastInteractionDate": "10/03/2022",
        "lastInteractionDateUrl": "www.google.com",
        "interactionNotesType": "",
        "interactionNotesUrl": "www.google.com",
        "addedToThemeOn": "11/10/2022",
        "addedToThemeOnUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "University of Chicago Endowment",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Leonardo Meza",
        "relationshipOwnerUrl": "www.google.com",
        "entityType1": "Endowment",
        "lastInteractionDate": "08/16/2022",
        "lastInteractionDateUrl": "www.google.com",
        "interactionNotesType": "",
        "interactionNotesUrl": "www.google.com",
        "addedToThemeOn": "11/10/2022",
        "addedToThemeOnUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "Teachers Retirement System of the State of Illinois",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Richard Fisher",
        "relationshipOwnerUrl": "www.google.com",
        "entityType1": "Public Pension",
        "lastInteractionDate": "10/14/2022",
        "lastInteractionDateUrl": "www.google.com",
        "interactionNotesType": "",
        "interactionNotesUrl": "www.google.com",
        "addedToThemeOn": "11/10/2022",
        "addedToThemeOnUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "Utah School and Institutional Trust Funds",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Laruen Murphy",
        "relationshipOwnerUrl": "www.google.com",
        "entityType1": "Public Pension",
        "lastInteractionDate": "11/16/2022",
        "lastInteractionDateUrl": "www.google.com",
        "interactionNotesType": "They defintely want to move ahead with Senture but are not sure about the Aksia investment. We ran out of time to discuss Fund IV and this will need to be rescheduled. Interestingly Margot mentioned that they will be looking at ESG investments soon",
        "interactionNotesUrl": "www.google.com",
        "addedToThemeOn": "11/10/2022",
        "addedToThemeOnUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "Wyoming State Loan and Investment Board",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Christine Wilkinson",
        "relationshipOwnerUrl": "www.google.com",
        "entityType1": "Public Pension",
        "lastInteractionDate": "11/07/2022",
        "lastInteractionDateUrl": "www.google.com",
        "interactionNotesType": "",
        "interactionNotesUrl": "www.google.com",
        "addedToThemeOn": "11/10/2022",
        "addedToThemeOnUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "Chicago & Vicinity Laborers' District Council Pension Plan",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Robert Lozano",
        "relationshipOwnerUrl": "www.google.com",
        "entityType1": "Public Pension",
        "lastInteractionDate": "11/16/2022",
        "lastInteractionDateUrl": "www.google.com",
        "interactionNotesType": "",
        "interactionNotesUrl": "www.google.com",
        "addedToThemeOn": "11/10/2022",
        "addedToThemeOnUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "New York City Police Pension Fund",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Mark Stanley",
        "relationshipOwnerUrl": "www.google.com",
        "entityType1": "Public Pension",
        "lastInteractionDate": "10/19/2022",
        "lastInteractionDateUrl": "www.google.com",
        "interactionNotesType": "",
        "interactionNotesUrl": "www.google.com",
        "addedToThemeOn": "11/10/2022",
        "addedToThemeOnUrl": "www.google.com",
        "lognote": "Log Notes"
    }
];

investorsData = [
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "Maryland State Retirement and Pension System",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Mark Stanley",
        "relationshipOwnerUrl": "www.google.com",
        "entityType1": "Public Pension",
        "lastInteractionDate": "10/19/2022",
        "lastInteractionDateUrl": "www.google.com",
        "interactionNotesType": "From: rlozano@cirruscapitals.com To: dcollinger@ssi.com Cc: lmurphy@cirruscapitals.com ; tpaiva@tlk.com Hi Del Collinger, Very happy to catch on these topics. Are you free on Monday? My schedule is relatively flexible that day - please suggest a time that works for you. Thank you, Del Robert Lozano Partner, Cirrus Capital",
        "interactionNotesUrl": "www.google.com",
        "addedToThemeOn": "11/10/2022",
        "addedToThemeOnUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "California State Teachers' Retirement System",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Michele Chandler",
        "relationshipOwnerUrl": "www.google.com",
        "entityType1": "Public Pension",
        "lastInteractionDate": "01/10/2023",
        "lastInteractionDateUrl": "www.google.com",
        "interactionNotesType": "Had a productive call with Margot at CalSTRS team\n\nMain discussion points:\n\n• We discussed Cirrus IR Fund III performance\n• We then discussed their possible commitment to Cirrus IR Fund IV\nMargot was happy with the performance of Fund III while had some concerns that there was too much exposure to the renewables sector.\n\nWe then discussed their commitment to Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they’ve finished reviewing the first set of documents. Margot they they’re getting close to their allocation limits for private equity and needs to decide how much they can commit.\n\nThe meeting ran over – most likely they will schedule a follow up next month",
        "interactionNotesUrl": "www.google.com",
        "addedToThemeOn": "11/10/2022",
        "addedToThemeOnUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "Dartmouth College Endowment",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Leonardo Meza",
        "relationshipOwnerUrl": "www.google.com",
        "entityType1": "Endowment",
        "lastInteractionDate": "09/15/2022",
        "lastInteractionDateUrl": "www.google.com",
        "interactionNotesType": "Met with Tracy to discuss our overall performance. Spent the first half of the meeting discussing our portfolio and investment pipeline. She was quite interested in the kind of companies we are targeting, especially in energy and renewables. She said that they are bring on a new investment officer focused on direct investments. I mentioned Polyzen and Cisive as examples of two innovating companies.",
        "interactionNotesUrl": "www.google.com",
        "addedToThemeOn": "11/10/2022",
        "addedToThemeOnUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "New Orleans Fire Fighters' Pension and Relief Fund",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Richard Fisher",
        "relationshipOwnerUrl": "www.google.com",
        "entityType1": "Public Pension",
        "lastInteractionDate": "07/15/2022",
        "lastInteractionDateUrl": "www.google.com",
        "interactionNotesType": "From: lmurphy@cirruscapitals.com To: dstreiler@accusitesurgical.com Darren, Do you have time next week to discuss a divestiture opportunity from Corporate Call Centre? Thanks, Rob Robert Lozano Partner, Cirrus Capital",
        "interactionNotesUrl": "www.google.com",
        "addedToThemeOn": "11/10/2022",
        "addedToThemeOnUrl": "www.google.com",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityType": "Hardymon Family",
        "entityTypeUrl": "www.google.com",
        "relationshipOwnerType": "Laruen Murphy",
        "relationshipOwnerUrl": "www.google.com",
        "entityType1": "Family Office",
        "lastInteractionDate": "11/08/2022",
        "lastInteractionDateUrl": "www.google.com",
        "interactionNotesType": "Met with Michael and Tiffany. The agenda was to discuss the following co-investment opportunities:\n- Senture\n- Aksia\n- Fund IV\n\nThey defintely want to move ahead with Senture but are not sure about the Aksia investment. We ran out of time to discuss Fund IV and this will need to be rescheduled. Interestingly Margot mentioned that they will be looking at ESG investments soon",
        "interactionNotesUrl": "www.google.com",
        "addedToThemeOn": "11/10/2022",
        "addedToThemeOnUrl": "www.google.com",
        "lognote": "Log Notes"
    },
];

consultantsDataMain = [
    
        {
            "lognoteIcon": "utility:new_direct_message",
            "entityTypeUrl": "www.google.com",
            "entityType": "Baker Botts",
            "entityTypeType": "Advisor",
            "relationshipOwnerUrl": "www.google.com",
            "relationshipOwnerType": "Michele Chandler",
            "tierType": "1",
            "interactiondateType": "01/13/2023",
            "interactionNotesUrl": "www.google.com",
            "interactionNotesType": "Matt O'Leary for lunch in Beverly Hills\nGreat catch up. He is in town to meet with Mattel\nGave him latest update on our new fund and spoke about our focus on renewables and energy",
            "addedToThemeOnType": "11/10/2022",
            "lognote": "Log Notes"
        },
        {
            "lognoteIcon": "utility:new_direct_message",
            "entityTypeUrl": "www.google.com",
            "entityType": "Cambridge Associates",
            "entityTypeType": "Advisor",
            "relationshipOwnerUrl": "www.google.com",
            "relationshipOwnerType": "Leonardo Meza",
            "tierType": "1",
            "interactiondateType": "12/10/2022",
            "interactionNotesUrl": "www.google.com",
            "interactionNotesType": "Had a good meeting with Tiffany – she is working with many of our investors including Calstrs. The session was more to educate her on what our investment outlook and plan is for 2023. She was engaged throughout the discussion and had numerous questions for us.\n\nShe also recently got promoted at Cambridge and will be focusing on clients with our $100 million AUM",
            "addedToThemeOnType": "11/10/2022",
            "lognote": "Log Notes"
        },
        {
            "lognoteIcon": "utility:new_direct_message",
            "entityTypeUrl": "www.google.com",
            "entityType": "Meketa Investment Group",
            "entityTypeType": "Advisor",
            "relationshipOwnerUrl": "www.google.com",
            "relationshipOwnerType": "Richard Fisher",
            "tierType": "2",
            "interactiondateType": "09/05/2022",
            "interactionNotesUrl": "www.google.com",
            "interactionNotesType": "From: lmurphy@cirrusadvisors-ng.com\nTo: gbrown@oep.com\nSubject: Follow Up\nLauren,\n\nGood catching up on Tuesday and thanks again for hosting us at your offices. As a follow up, attached is the Project Cue Teaser and NDA.\nLet me know if you have any questions / comments on the NDA and I look forward to catching up soon.\n\nBest,\nLauren",
            "addedToThemeOnType": "11/10/2022",
            "lognote": "Log Notes"
        },
        {
            "lognoteIcon": "utility:new_direct_message",
            "entityTypeUrl": "www.google.com",
            "entityType": "Callan Associates",
            "entityTypeType": "Advisor",
            "relationshipOwnerUrl": "www.google.com",
            "relationshipOwnerType": "Laruen Murphy",
            "tierType": "2",
            "interactiondateType": "10/01/2022",
            "interactionNotesUrl": "www.google.com",
            "interactionNotesType": "Meet with Margaret at Damian. She's been working on with Ohio State and will share more information before the year is out.",
            "addedToThemeOnType": "11/10/2022",
            "lognote": "Log Notes"
        },
        {
            "lognoteIcon": "utility:new_direct_message",
            "entityTypeUrl": "www.google.com",
            "entityType": "Mercer",
            "entityTypeType": "Advisor",
            "relationshipOwnerUrl": "www.google.com",
            "relationshipOwnerType": "Christine Wilkinson",
            "tierType": "3",
            "interactiondateType": "01/20/2023",
            "interactionNotesUrl": "www.google.com",
            "interactionNotesType": "Spoke to Chris. He's recovered from a bad back which he injured while skiing. Chris mentioned he's been talking to New York City Pension Fund. Will connect again in a month.",
            "addedToThemeOnType": "11/10/2022",
            "lognote": "Log Notes"
        },
        {
            "lognoteIcon": "utility:new_direct_message",
            "entityTypeUrl": "www.google.com",
            "entityType": "Aon Hewitt Investment Consulting",
            "entityTypeType": "Advisor",
            "relationshipOwnerUrl": "www.google.com",
            "relationshipOwnerType": "Robert Lozano",
            "tierType": "3",
            "interactiondateType": "12/12/2022",
            "interactionNotesUrl": "www.google.com",
            "interactionNotesType": "",
            "addedToThemeOnType": "11/10/2022",
            "lognote": "Log Notes"
        },
        {
            "lognoteIcon": "utility:new_direct_message",
            "entityTypeUrl": "www.google.com",
            "entityType": "AndCo Consulting",
            "entityTypeType": "Advisor",
            "relationshipOwnerUrl": "www.google.com",
            "relationshipOwnerType": "Mark Stanley",
            "tierType": "3",
            "interactiondateType": "08/22/2022",
            "interactionNotesUrl": "www.google.com",
            "interactionNotesType": "",
            "addedToThemeOnType": "11/10/2022",
            "lognote": "Log Notes"
        },
        {
            "lognoteIcon": "utility:new_direct_message",
            "entityTypeUrl": "www.google.com",
            "entityType": "Aldus Equity",
            "entityTypeType": "Advisor",
            "relationshipOwnerUrl": "www.google.com",
            "relationshipOwnerType": "Michele Chandler",
            "tierType": "3",
            "interactiondateType": "09/30/2022",
            "interactionNotesUrl": "www.google.com",
            "interactionNotesType": "",
            "addedToThemeOnType": "11/10/2022",
            "lognote": "Log Notes"
        },
        {
            "lognoteIcon": "utility:new_direct_message",
            "entityTypeUrl": "www.google.com",
            "entityType": "Aksia",
            "entityTypeType": "Advisor",
            "relationshipOwnerUrl": "www.google.com",
            "relationshipOwnerType": "Leonardo Meza",
            "tierType": "4",
            "interactiondateType": "04/15/2022",
            "interactionNotesUrl": "www.google.com",
            "interactionNotesType": "",
            "addedToThemeOnType": "11/10/2022",
            "lognote": "Log Notes"
        },
        {
            "lognoteIcon": "utility:new_direct_message",
            "entityTypeUrl": "www.google.com",
            "entityType": "Aberdeen Asset Management",
            "entityTypeType": "Advisor",
            "relationshipOwnerUrl": "www.google.com",
            "relationshipOwnerType": "Richard Fisher",
            "tierType": "4",
            "interactiondateType": "02/02/2022",
            "interactionNotesUrl": "www.google.com",
            "interactionNotesType": "",
            "addedToThemeOnType": "11/10/2022",
            "lognote": "Log Notes"
        }
    
];


consultantsData = [
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityTypeUrl": "www.google.com",
        "entityType": "Baker Botts",
        "entityTypeType": "Advisor",
        "relationshipOwnerUrl": "www.google.com",
        "relationshipOwnerType": "Michele Chandler",
        "tierType": "1",
        "interactiondateType": "01/13/2023",
        "interactionNotesUrl": "www.google.com",
        "interactionNotesType": "Matt O'Leary for lunch in Beverly Hills\nGreat catch up. He is in town to meet with Mattel\nGave him latest update on our new fund and spoke about our focus on renewables and energy",
        "addedToThemeOnType": "11/10/2022",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityTypeUrl": "www.google.com",
        "entityType": "Cambridge Associates",
        "entityTypeType": "Advisor",
        "relationshipOwnerUrl": "www.google.com",
        "relationshipOwnerType": "Leonardo Meza",
        "tierType": "1",
        "interactiondateType": "12/10/2022",
        "interactionNotesUrl": "www.google.com",
        "interactionNotesType": "Had a good meeting with Tiffany – she is working with many of our investors including Calstrs. The session was more to educate her on what our investment outlook and plan is for 2023. She was engaged throughout the discussion and had numerous questions for us.\n\nShe also recently got promoted at Cambridge and will be focusing on clients with our $100 million AUM",
        "addedToThemeOnType": "11/10/2022",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityTypeUrl": "www.google.com",
        "entityType": "Meketa Investment Group",
        "entityTypeType": "Advisor",
        "relationshipOwnerUrl": "www.google.com",
        "relationshipOwnerType": "Richard Fisher",
        "tierType": "2",
        "interactiondateType": "09/05/2022",
        "interactionNotesUrl": "www.google.com",
        "interactionNotesType": "From: lmurphy@cirrusadvisors-ng.com\nTo: gbrown@oep.com\nSubject: Follow Up\nLauren,\n\nGood catching up on Tuesday and thanks again for hosting us at your offices. As a follow up, attached is the Project Cue Teaser and NDA.\nLet me know if you have any questions / comments on the NDA and I look forward to catching up soon.\n\nBest,\nLauren",
        "addedToThemeOnType": "11/10/2022",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityTypeUrl": "www.google.com",
        "entityType": "Callan Associates",
        "entityTypeType": "Advisor",
        "relationshipOwnerUrl": "www.google.com",
        "relationshipOwnerType": "Laruen Murphy",
        "tierType": "2",
        "interactiondateType": "10/01/2022",
        "interactionNotesUrl": "www.google.com",
        "interactionNotesType": "Meet with Margaret at Damian. She's been working on with Ohio State and will share more information before the year is out.",
        "addedToThemeOnType": "11/10/2022",
        "lognote": "Log Notes"
    },
    {
        "lognoteIcon": "utility:new_direct_message",
        "entityTypeUrl": "www.google.com",
        "entityType": "Mercer",
        "entityTypeType": "Advisor",
        "relationshipOwnerUrl": "www.google.com",
        "relationshipOwnerType": "Christine Wilkinson",
        "tierType": "3",
        "interactiondateType": "01/20/2023",
        "interactionNotesUrl": "www.google.com",
        "interactionNotesType": "Spoke to Chris. He's recovered from a bad back which he injured while skiing. Chris mentioned he's been talking to New York City Pension Fund. Will connect again in a month.",
        "addedToThemeOnType": "11/10/2022",
        "lognote": "Log Notes"
    }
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


    ideas_deal = [
        {entityType: 'Renewable Revolution',entityTypeUrl: 'www.google.com',date:'01/04/2024', description: 'Capitalize on the shift towards sustainable energy with investments in solar, wind, and hydroelectric power projects. This strategy targets innovations in energy storage and grid solutions to facilitate a cleaner future.',},
        {entityType: 'Tech Frontier',entityTypeUrl: 'www.google.com', date:'12/05/2023',description: 'Explore frontier technology investments in AI, blockchain, and next-gen computing, harnessing their potential to disrupt industries from finance to manufacturing.',},
        {entityType: 'Sustainable Building',entityTypeUrl: 'www.google.com', date:'10/15/2023',description: 'Promote eco-friendly construction practices with investments in green building projects that use sustainable materials and technologies to reduce environmental impact.',},

    ];


    data_ideasMain = [
        {entityType: 'Renewable Revolution',entityTypeUrl: 'www.google.com',date:'01/04/2024', description: 'Capitalize on the shift towards sustainable energy with investments in solar, wind, and hydroelectric power projects. This strategy targets innovations in energy storage and grid solutions to facilitate a cleaner future.',},
        {entityType: 'Tech Frontier',entityTypeUrl: 'www.google.com', date:'12/05/2023',description: 'Explore frontier technology investments in AI, blockchain, and next-gen computing, harnessing their potential to disrupt industries from finance to manufacturing.',},
        {entityType: 'Sustainable Building',entityTypeUrl: 'www.google.com', date:'10/15/2023',description: 'Promote eco-friendly construction practices with investments in green building projects that use sustainable materials and technologies to reduce environmental impact.',},

    ];

    data_clips = [
        {entityType: 'Renewables Energy Market Overview',entityTypeUrl: 'www.google.com', description: 'Get a comprehensive view of the renewables energy market.',},
        {entityType: 'Quantitative Analysis in Renewables Energy',entityTypeUrl: 'www.google.com', description: 'Harness the power of data-driven insights for renewables energy investments.',},
        {entityType: 'Portfolio Performance in Renewables Energy',entityTypeUrl: 'www.google.com', description: 'Maximize returns while minimizing risks in the renewables energy portfolio.',},
        {entityType: 'Renewables Chicago Event Summary',entityTypeUrl: 'www.google.com', description: 'Recap of key insights from the Renewables Chicago Event.',},
        {entityType: 'Risk Analysis in Renewables Energy',entityTypeUrl: 'www.google.com', description: 'Mitigate risks and safeguard investments in the renewables energy sector.',},


    ];


    data_clipsMain = [
        {entityType: 'Renewables Energy Market Overview',entityTypeUrl: 'www.google.com', description: 'Get a comprehensive view of the renewables energy market.',},
        {entityType: 'Quantitative Analysis in Renewables Energy',entityTypeUrl: 'www.google.com', description: 'Harness the power of data-driven insights for renewables energy investments.',},
        {entityType: 'Portfolio Performance in Renewables Energy',entityTypeUrl: 'www.google.com', description: 'Maximize returns while minimizing risks in the renewables energy portfolio.',},
        {entityType: 'Renewables Chicago Event Summary',entityTypeUrl: 'www.google.com', description: 'Recap of key insights from the Renewables Chicago Event.',},
        {entityType: 'Risk Analysis in Renewables Energy',entityTypeUrl: 'www.google.com', description: 'Mitigate risks and safeguard investments in the renewables energy sector.',},


    ];

    column_clips = [
        { label: 'Name', fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'button',initialWidth:300, cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, variant: 'base', name: 'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Summary', fieldName: 'description',hideDefaultActions: true,  fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base',tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},
    ];





    data_files= [
        {entityType: 'Strategic Investments in Wind Energy Infrastructure: Identifying Long-term Value Creation',entityTypeUrl: this.Capstone_Partners_BPO_url},
        {entityType: 'Convertible Bonds in Green HealthTech: Financial Instruments Driving Innovation',entityTypeUrl: this.Capstone_Partners_BPO_url},
        {entityType: 'Options Trading in the Clean Tech Sector: Risk Assessment and Strategic Approaches',entityTypeUrl: this.Capstone_Partners_BPO_url},
        {entityType: 'Water Resource Management Investments: Analyzing Profitability and Sustainability',entityTypeUrl: this.Capstone_Partners_BPO_url},


    ];

    data_filesMain = [
        {entityType: 'Strategic Investments in Wind Energy Infrastructure: Identifying Long-term Value Creation',entityTypeUrl: this.Capstone_Partners_BPO_url},
        {entityType: 'Convertible Bonds in Green HealthTech: Financial Instruments Driving Innovation',entityTypeUrl: this.Capstone_Partners_BPO_url},
        {entityType: 'Options Trading in the Clean Tech Sector: Risk Assessment and Strategic Approaches',entityTypeUrl: this.Capstone_Partners_BPO_url},
        {entityType: 'Water Resource Management Investments: Analyzing Profitability and Sustainability',entityTypeUrl: this.Capstone_Partners_BPO_url},
        {entityType: 'Maximizing Returns from Distressed Debt in Sustainable Construction',entityTypeUrl: this.Capstone_Partners_BPO_url},
        {entityType: 'Economic Impacts of Renewable Initiatives in Traditional Energy Companies',entityTypeUrl: this.Capstone_Partners_BPO_url},
        {entityType: 'Integrating Renewable Strategies in National Oil Companies',entityTypeUrl: this.Capstone_Partners_BPO_url},
        {entityType: 'The Role of Traditional Utilities in the Renewable Energy Landscape',entityTypeUrl: this.Capstone_Partners_BPO_url},
        {entityType: 'Financial Modeling for Solar Energy Projects: Predicting Performance and Volatility',entityTypeUrl: this.Capstone_Partners_BPO_url},
        {entityType: 'Leveraging Big Data for Investment Decisions in Renewable Energy Markets',entityTypeUrl: this.Capstone_Partners_BPO_url},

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
        {entityType: 'William Adams', entityTypeUrl: 'www.google.com',firmName: 'Bank of America', fieldName: 'stage', description: 'William Adams is a seasoned senior trader at Bank of America, specializing in equity prime brokerage services. With his expertise in financing, clearing, and execution services, William helps institutional clients optimize their trading strategies and manage risk effectively, contributing to their success in the competitive financial markets.',},
        {entityType: 'Emily Davis', entityTypeUrl: 'www.google.com',firmName: 'Goldman Sachs Group', fieldName: 'stage', description: 'Emily Davis is a talented equities trader at Goldman Sachs Group, specializing in executing trades in the dynamic equities market. With her analytical skills and strategic approach, Emily identifies lucrative trading opportunities and executes trades with speed and accuracy, contributing to the firm\'s success in the highly competitive financial landscape.',},
        {entityType: 'Daniel Lee', entityTypeUrl: 'www.google.com',firmName: 'UBS', fieldName: 'stage', description: 'Daniel Lee is a dedicated trader at UBS, with a focus on sustainable investing and innovative solutions. With his strategic mindset and commitment to delivering value, Daniel helps clients achieve their financial goals while contributing to positive social and environmental impact, reinforcing UBS\'s position as a leading global financial services firm.',},
        {entityType: 'Jessica Lee', entityTypeUrl: 'www.google.com',firmName: 'Morgan Stanley', fieldName: 'stage', description: 'Jessica Lee is a dynamic sales trader at Morgan Stanley, known for her exceptional client service and strategic insights. With her strong communication skills and deep understanding of market trends, Jessica provides tailored solutions to clients, empowering them to make informed trading decisions and maximize their investment opportunities.',},
        {entityType: 'Rachel Clark', entityTypeUrl: 'www.google.com',firmName: 'Barclays', fieldName: 'stage', description: 'Rachel Clark is a skilled sales trader at Barclays, known for her ability to provide personalized service and strategic insights to clients. With her deep understanding of market trends and commitment to delivering exceptional client experiences, Rachel helps clients navigate financial markets effectively, contributing to their success and growth.',},


    ];

   //Data Table main
   data_contactmain = [
    {entityType: 'William Adams', entityTypeUrl: 'www.google.com',firmName: 'Bank of America', fieldName: 'stage', description: 'William Adams is a seasoned senior trader at Bank of America, specializing in equity prime brokerage services. With his expertise in financing, clearing, and execution services, William helps institutional clients optimize their trading strategies and manage risk effectively, contributing to their success in the competitive financial markets.',},
    {entityType: 'Emily Davis', entityTypeUrl: 'www.google.com',firmName: 'Goldman Sachs Group', fieldName: 'stage', description: 'Emily Davis is a talented equities trader at Goldman Sachs Group, specializing in executing trades in the dynamic equities market. With her analytical skills and strategic approach, Emily identifies lucrative trading opportunities and executes trades with speed and accuracy, contributing to the firm\'s success in the highly competitive financial landscape.',},
    {entityType: 'Daniel Lee', entityTypeUrl: 'www.google.com',firmName: 'UBS', fieldName: 'stage', description: 'Daniel Lee is a dedicated trader at UBS, with a focus on sustainable investing and innovative solutions. With his strategic mindset and commitment to delivering value, Daniel helps clients achieve their financial goals while contributing to positive social and environmental impact, reinforcing UBS\'s position as a leading global financial services firm.',},
    {entityType: 'Jessica Lee', entityTypeUrl: 'www.google.com',firmName: 'Morgan Stanley', fieldName: 'stage', description: 'Jessica Lee is a dynamic sales trader at Morgan Stanley, known for her exceptional client service and strategic insights. With her strong communication skills and deep understanding of market trends, Jessica provides tailored solutions to clients, empowering them to make informed trading decisions and maximize their investment opportunities.',},
    {entityType: 'Rachel Clark', entityTypeUrl: 'www.google.com',firmName: 'Barclays', fieldName: 'stage', description: 'Rachel Clark is a skilled sales trader at Barclays, known for her ability to provide personalized service and strategic insights to clients. With her deep understanding of market trends and commitment to delivering exceptional client experiences, Rachel helps clients navigate financial markets effectively, contributing to their success and growth.',},
    {entityType: 'Michael Thompson', entityTypeUrl: 'www.google.com',firmName: 'Goldman Sachs Group', fieldName: 'stage', description: 'Michael Thompson is a seasoned senior trader at Goldman Sachs Group, known for his expertise in investment banking and securities trading. With a wealth of experience in mergers and acquisitions, Michael executes complex trades with precision, delivering exceptional value to a diverse clientele of corporations, governments, and high-net-worth individuals.',},
    {entityType: 'Natalie Brown', entityTypeUrl: 'www.google.com',firmName: 'Bank of America', fieldName: 'stage', description: 'Natalie Brown is a skilled equities trader at Bank of America, known for her ability to execute trades with precision and efficiency. With her deep understanding of market trends and commitment to delivering results, Natalie contributes to the firm\'s success in providing comprehensive prime brokerage solutions to institutional clients.',},
    {entityType: 'Andrew Chen', entityTypeUrl: 'www.google.com',firmName: 'J.P. Morgan', fieldName: 'stage', description: 'Andrew Chen is a seasoned senior trader at J.P. Morgan, renowned for his expertise in investment banking and private banking solutions. With a focus on risk management and strategic portfolio management, Andrew delivers value to a diverse client base, ranging from corporations to high-net-worth individuals, helping them achieve their financial goals.',},
    {entityType: 'Lucas Martin', entityTypeUrl: 'www.google.com',firmName: 'BNP Paribas Prime Brokerage International', fieldName: 'stage', description: 'Lucas Martin is a seasoned senior trader at BNP Paribas Prime Brokerage International, specializing in providing comprehensive prime brokerage solutions to institutional clients. With his extensive experience and customized approach, Lucas helps clients optimize their trading operations and manage risk efficiently, contributing to their success in the competitive financial landscape.',},
    {entityType: 'Sophia Smith', entityTypeUrl: 'www.google.com',firmName: 'UBS', fieldName: 'stage', description: 'Sophia Smith is a skilled sales trader at UBS, known for her ability to provide personalized service and strategic insights to clients. With her deep understanding of market dynamics and commitment to delivering exceptional client experiences, Sophia helps clients navigate financial markets effectively, empowering them to achieve their investment objectives.',},
    {entityType: 'Alex Miller', entityTypeUrl: 'www.google.com',firmName: 'Barclays', fieldName: 'stage', description: 'Alex Miller is a dedicated trader at Barclays, with expertise in investment banking and corporate banking services. With his strategic mindset and commitment to delivering results, Alex helps clients achieve their financial goals, reinforcing Barclays\'s position as a global leader in capital markets and financial services.',},
    {entityType: 'Mark Johnson', entityTypeUrl: 'www.google.com',firmName: 'Credit Suisse', fieldName: 'stage', description: 'Mark Johnson is a seasoned trader at Credit Suisse, with expertise in wealth management and investment banking services. With his strategic approach and commitment to delivering exceptional service, Mark helps clients navigate financial markets effectively, providing tailored solutions to meet their unique investment objectives and maximize returns.',},
    {entityType: 'Sarah Johnson', entityTypeUrl: 'www.google.com',firmName: 'IG Group', fieldName: 'stage', description: 'Sarah Johnson is a skilled sales trader at IG Group, adept at building and maintaining strong client relationships. With her deep understanding of the platform\'s features and market dynamics, Sarah provides valuable insights and support to clients, ensuring they make informed trading decisions to achieve their financial goals.',},
    {entityType: 'Olivia Taylor', entityTypeUrl: 'www.google.com',firmName: 'J.P. Morgan', fieldName: 'stage', description: 'Olivia Taylor is a skilled equities trader at J.P. Morgan, specializing in executing trades in the dynamic equities market. With her analytical prowess and ability to identify emerging market trends, Olivia executes trades with precision, contributing to the firm\'s success in the competitive financial landscape and delivering value to clients.',},
    {entityType: 'David Garcia', entityTypeUrl: 'www.google.com',firmName: 'Morgan Stanley', fieldName: 'stage', description: 'David Garcia is a dedicated trader at Morgan Stanley, with a focus on delivering results in investment banking and institutional securities. With his in-depth market knowledge and proactive approach, David executes trades with precision, helping clients navigate complex financial challenges and achieve their investment objectives.',},
    {entityType: 'Chloe Anderson', entityTypeUrl: 'www.google.com',firmName: 'BNP Paribas Prime Brokerage International ', fieldName: 'stage', description: 'Chloe Anderson is a skilled equities trader at BNP Paribas Prime Brokerage International, known for her ability to execute trades with precision and expertise. With her analytical skills and strategic approach, Chloe identifies trading opportunities and delivers value to clients, reinforcing the firm\'s position as a trusted partner in the financial markets.',},
    {entityType: 'John Smith', entityTypeUrl: 'www.google.com',firmName: 'IG Group', fieldName: 'stage', description: 'John Smith is a seasoned trader at IG Group, specializing in various financial markets such as forex, shares, indices, commodities, and cryptocurrencies. With a keen eye for market trends and a knack for leveraging innovative trading technology, John helps both retail and institutional clients navigate and capitalize on market opportunities.',},

];

       columns_contact = [
        { label: 'Contacts Name',initialWidth:300, hideDefaultActions: true,fieldName: 'entityTypeUrl', type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},

        { label: 'Account Name',initialWidth:300, fieldName: 'entityTypeUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'firmName', }, target: '_blank', tooltip: {fieldName: 'firmName'}}},

        { label: 'Description', fieldName: 'description',hideDefaultActions: true,  fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},
    ];

    //Data Table
    data_deal = [
        {entityType: 'BRCRED AAA CLO', entityTypeUrl: 'www.google.com', date: '09/03/2024', interactionNote: 'Met with Margot and Harry to discuss the portfolio of opportunities. Allianz is looking to diversify their risk portfolio. We mentioned that the credit market may be a good option. And since they don’t want to take excessive risk, some of the AAA products like BCRED might be worth looking into.\n\nMargot also mentioned that Cambridge is advising them on their fund investment decisions. They will get back to us about Cirrus Fund IV shortly',},
        {entityType: 'ASPN BBB CLO', entityTypeUrl: 'www.google.com', date: '07/01/2024', interactionNote: 'Had a broad discussion with Margot and the risk team about portfolio diversification strategies and how we could assist their team. We presented the option to increase their investments in credit products to balance their traditional fund investments.\n\nThey had several questions about the higher risk CLO options especially the BBB rated ones. We presented a few CLOs like ASPN, BRCRED and went over the structure and the risk profiles',},
        {entityType: 'VSTQ AA CLO', entityTypeUrl: 'www.google.com', date: '08/04/2024', interactionNote: 'Spoke with Suzie as part of our quarterly catchup. She mentioned that there has been an uptick in the energy sector, especially renewables. There is a surge of good AAA products expected in the market later this year. She said she will be sending me information about VSTQ AA and that I should seriously consider it',},
        {entityType: 'JPCRED AAA CLO', entityTypeUrl: 'www.google.com', date: '04/22/2024', interactionNote: 'From: Suzie Patterson To: Eric Davidson Subject: Opportunity in Renewables Body: Hi Eric, Attached are 3 products that you will find interesting. I’ll talk about JPCRED with you tomorrow but in the meantime you should also look at VSTQ and ASPN – I feel both are very good options for their pricing and also offers investors an option to diversify into higher risk credit options',},
        {entityType: 'VSTQ AAA CLO', entityTypeUrl: 'www.google.com', date: '06/05/2024', interactionNote: 'Met with Tim, Scott and Amy to go over their questions regarding investing in VSTQ AAA. Calstrs was considering this along with their investment in Cirrus Fund IV. They have a new compliance requirement for which they need additional information. That is the only hold up since the investment has been approved by the IC',},

    ];

     //Data Table
     data_dealmain = [
        {entityType: 'BRCRED AAA CLO', entityTypeUrl: 'www.google.com', date: '09/03/2024', interactionNote: 'Met with Margot and Harry to discuss the portfolio of opportunities. Allianz is looking to diversify their risk portfolio. We mentioned that the credit market may be a good option. And since they don’t want to take excessive risk, some of the AAA products like BCRED might be worth looking into.\n\nMargot also mentioned that Cambridge is advising them on their fund investment decisions. They will get back to us about Cirrus Fund IV shortly',},
        {entityType: 'ASPN BBB CLO', entityTypeUrl: 'www.google.com', date: '07/01/2024', interactionNote: 'Had a broad discussion with Margot and the risk team about portfolio diversification strategies and how we could assist their team. We presented the option to increase their investments in credit products to balance their traditional fund investments.\n\nThey had several questions about the higher risk CLO options especially the BBB rated ones. We presented a few CLOs like ASPN, BRCRED and went over the structure and the risk profiles',},
        {entityType: 'VSTQ AA CLO', entityTypeUrl: 'www.google.com', date: '08/04/2024', interactionNote: 'Spoke with Suzie as part of our quarterly catchup. She mentioned that there has been an uptick in the energy sector, especially renewables. There is a surge of good AAA products expected in the market later this year. She said she will be sending me information about VSTQ AA and that I should seriously consider it',},
        {entityType: 'JPCRED AAA CLO', entityTypeUrl: 'www.google.com', date: '04/22/2024', interactionNote: 'From: Suzie Patterson To: Eric Davidson Subject: Opportunity in Renewables Body: Hi Eric, Attached are 3 products that you will find interesting. I’ll talk about JPCRED with you tomorrow but in the meantime you should also look at VSTQ and ASPN – I feel both are very good options for their pricing and also offers investors an option to diversify into higher risk credit options',},
        {entityType: 'VSTQ AAA CLO', entityTypeUrl: 'www.google.com', date: '06/05/2024', interactionNote: 'Met with Tim, Scott and Amy to go over their questions regarding investing in VSTQ AAA. Calstrs was considering this along with their investment in Cirrus Fund IV. They have a new compliance requirement for which they need additional information. That is the only hold up since the investment has been approved by the IC',},



    ];

    columns_securities = [
        { label: 'Products',initialWidth:300, fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Interaction Note',initialWidth:300, fieldName: 'interactionNote',hideDefaultActions: true,  fieldName: 'interactionNote',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'interactionNote' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'interactionNote' }, title: { fieldName: 'stagfaceValuee' }},cellAttributes:{ class: 'text-black detail-text'}},
        { label: 'Date', fieldName: 'date',hideDefaultActions: true, fieldName: 'date',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'date' }, target: '_blank',variant: 'base',name:'date', tooltip: { fieldName: 'date' }, title: { fieldName: 'date' }},cellAttributes:{ class: 'text-black detail-text'}},

    ];

    columns_ideas = [
        { label: 'Name',initialWidth:300, fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Description', fieldName: 'description',hideDefaultActions: true, fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base',name:'description', tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},
        { label: 'Date',initialWidth:300, fieldName: 'date',hideDefaultActions: true,  fieldName: 'date',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'date' }, variant: 'base', tooltip: { fieldName: 'date' }, title: { fieldName: 'date' }},cellAttributes:{ class: 'text-black detail-text'}},

    ];

     //Data Table
    data_interaction = [
        {entityType: 'GreenTech Innovations Ltd. Options', entityTypeUrl: 'www.google.com', date: '01/05/2024', description: 'Today, we received exclusive insights from one of our seasoned traders at Morgan Stanley regarding the potential game-changer, GreenTech Innovations Ltd. options. In a captivating exchange, our trader shared intricate details about market sentiment, emerging trends, and competitor strategies. Their expertise illuminated the unique investment thesis behind GreenTech, capturing the attention of our discerning client. As our trader painted a vivid picture of opportunity, it became evident that GreenTech is not just another option; it\'s a catalyst for sustainable innovation with substantial upside potential. Our client, known for their strategic foresight, is now eager to explore this promising avenue further. Morgan Stanley continues to lead the way in uncovering lucrative opportunities that transcend conventional wisdom.',},
        {entityType: 'Investment in NorthWind Energy Corp. for Renewable Growth', entityTypeUrl: 'www.google.com', date: '01/05/2024', description: 'From: John Doe (Goldman Sachs) To: Alex Smith (The D.E. Shaw Group) Subject: Investment in NorthWind Energy Corp. for Renewable Growth Body: Dear Alex, With the increasing demand for renewable energy, we believe NorthWind Energy Corp. stands out as a strong investment opportunity. Their recent expansion in wind turbine installations across Europe is a testament to their commitment and expertise in the renewable sector. We recommend considering a strategic position in NorthWind to capitalize on this growing trend. Best Regards, John Doe, Goldman Sachs',},
        {entityType: 'Strategic Opportunity in BioFuture Healthcare Convertible Bonds', entityTypeUrl: 'www.google.com', date: '01/04/2024', description: 'From: Emily White (Morgan Stanley) To: Michael Johnson (Sculptor Capital Management) Subject: Strategic Opportunity in BioFuture Healthcare Convertible Bonds Body: Hi Michael, The healthcare sector is poised for significant innovations, and BioFuture\'s latest offering in convertible bonds presents a valuable entry point. Their focus on pioneering healthcare technologies could yield high returns. We suggest a deep dive into this opportunity soon. Regards, Emily White, Morgan Stanley',},
        {entityType: 'Tech Frontier: Invest in Quantum Computing Co. Futures', entityTypeUrl: 'www.google.com', date: '12/05/2023', description: 'From: Chris Green (J.P. Morgan) To: Linda Hill (Brookfield Oaktree Holdings) Subject: Tech Frontier: Invest in Quantum Computing Co. Futures Body: Linda, As we scout the horizon of technological advancements, Quantum Computing Co. futures stand out. Their recent breakthroughs in quantum processing speed place them well ahead of competitors. Investing now could secure substantial future benefits. Cheers, Chris Green, J.P. Morgan',},
        {entityType: 'Explore Sustainable Building with EcoBuild Construction Co.', entityTypeUrl: 'www.google.com', date: '10/15/2023', description: 'From: Robert Lee (Credit Suisse) To: Sarah Fox (BlackRock) Subject: Explore Sustainable Building with EcoBuild Construction Co. Body: Sarah, In line with our focus on sustainable investment opportunities, EcoBuild Construction Co.\'s approach to eco-friendly building materials presents a promising prospect. Their distressed debt is undervalued, providing a strategic investment point for forward-thinking portfolios. Kind regards, Robert Lee, Credit Suisse',},


    ];

   data_Interactionsmain  = [
        {entityType: 'GreenTech Innovations Ltd. Options', entityTypeUrl: 'www.google.com', date: '01/05/2024', description: 'Today, we received exclusive insights from one of our seasoned traders at Morgan Stanley regarding the potential game-changer, GreenTech Innovations Ltd. options. In a captivating exchange, our trader shared intricate details about market sentiment, emerging trends, and competitor strategies. Their expertise illuminated the unique investment thesis behind GreenTech, capturing the attention of our discerning client. As our trader painted a vivid picture of opportunity, it became evident that GreenTech is not just another option; it\'s a catalyst for sustainable innovation with substantial upside potential. Our client, known for their strategic foresight, is now eager to explore this promising avenue further. Morgan Stanley continues to lead the way in uncovering lucrative opportunities that transcend conventional wisdom.',},
        {entityType: 'Investment in NorthWind Energy Corp. for Renewable Growth', entityTypeUrl: 'www.google.com', date: '01/05/2024', description: 'From: John Doe (Goldman Sachs) To: Alex Smith (The D.E. Shaw Group) Subject: Investment in NorthWind Energy Corp. for Renewable Growth Body: Dear Alex, With the increasing demand for renewable energy, we believe NorthWind Energy Corp. stands out as a strong investment opportunity. Their recent expansion in wind turbine installations across Europe is a testament to their commitment and expertise in the renewable sector. We recommend considering a strategic position in NorthWind to capitalize on this growing trend. Best Regards, John Doe, Goldman Sachs',},
        {entityType: 'Strategic Opportunity in BioFuture Healthcare Convertible Bonds', entityTypeUrl: 'www.google.com', date: '01/04/2024', description: 'From: Emily White (Morgan Stanley) To: Michael Johnson (Sculptor Capital Management) Subject: Strategic Opportunity in BioFuture Healthcare Convertible Bonds Body: Hi Michael, The healthcare sector is poised for significant innovations, and BioFuture\'s latest offering in convertible bonds presents a valuable entry point. Their focus on pioneering healthcare technologies could yield high returns. We suggest a deep dive into this opportunity soon. Regards, Emily White, Morgan Stanley',},
        {entityType: 'Tech Frontier: Invest in Quantum Computing Co. Futures', entityTypeUrl: 'www.google.com', date: '12/05/2023', description: 'From: Chris Green (J.P. Morgan) To: Linda Hill (Brookfield Oaktree Holdings) Subject: Tech Frontier: Invest in Quantum Computing Co. Futures Body: Linda, As we scout the horizon of technological advancements, Quantum Computing Co. futures stand out. Their recent breakthroughs in quantum processing speed place them well ahead of competitors. Investing now could secure substantial future benefits. Cheers, Chris Green, J.P. Morgan',},
        {entityType: 'Explore Sustainable Building with EcoBuild Construction Co.', entityTypeUrl: 'www.google.com', date: '10/15/2023', description: 'From: Robert Lee (Credit Suisse) To: Sarah Fox (BlackRock) Subject: Explore Sustainable Building with EcoBuild Construction Co. Body: Sarah, In line with our focus on sustainable investment opportunities, EcoBuild Construction Co.\'s approach to eco-friendly building materials presents a promising prospect. Their distressed debt is undervalued, providing a strategic investment point for forward-thinking portfolios. Kind regards, Robert Lee, Credit Suisse',},
        {entityType: 'Water World Ventures: AquaPure Waters Inc. Investment', entityTypeUrl: 'www.google.com', date: '07/22/2023', description: 'From: Anita Baker (Barclays) To: James Carter (JP Morgan Chase) Subject: Water World Ventures: AquaPure Waters Inc. Investment Body: James, With global water scarcity on the rise, investing in AquaPure Waters Inc. could not only offer substantial returns but also support essential water purification technologies. Their latest projects show promising expansion and innovation. Best, Anita Baker, Barclays',},
        {entityType: 'SmartHome Technologies REIT for Smart Living Growth', entityTypeUrl: 'www.google.com', date: '06/03/2023', description: 'From: Mike Wilson (IG Group) To: Rebecca Morris (American Century Investments) Subject: SmartHome Technologies REIT for Smart Living Growth Body: Rebecca, As the world moves towards smarter living solutions, SmartHome Technologies REIT stands at the forefront of this trend. Their recent developments in automated home systems are proving lucrative. We recommend bolstering your portfolio with this asset. Sincerely, Mike Wilson, IG Group',},
        {entityType: 'AutoPilot Initiative: Future Mobility Synthetic CDO', entityTypeUrl: 'www.google.com', date: '01/25/2023', description: 'From: Laura Davis (Bank of America) To: Daniel King (Cetera Financial Group) Subject: AutoPilot Initiative: Future Mobility Synthetic CDO Body: Daniel, The automotive industry is shifting towards automation faster than ever. Investing in Future Mobility\'s Synthetic CDO offers a unique angle on this transformative trend. This is an ideal time to consider adding it to your asset mix. Warm regards, Laura Davis, Bank of America',},
        {entityType: 'Cyber Guard: Securing Investments in CyberSecure Networks Ltd.', entityTypeUrl: 'www.google.com', date: '12/12/2022', description: 'From: Henry Taylor (UBS) To: Nicole Brown (Hollow Brook Wealth Management) Subject: Cyber Guard: Securing Investments in CyberSecure Networks Ltd. Body: Nicole, As cyber threats increase, the need for robust cybersecurity solutions is more critical than ever. CyberSecure Networks Ltd. is a leader in this space, providing essential security services. We suggest a significant investment to safeguard and potentially boost your returns. Regards, Henry Taylor, UBS',},
        {entityType: 'Media Evolution with NextGen Media Holdings', entityTypeUrl: 'www.google.com', date: '12/12/2022', description: 'From: Jessica Clark (BNP Paribas) To: Mark White (Edelman Financial Engines) Subject: Media Evolution with NextGen Media Holdings Body: Mark, Media industries are rapidly evolving, and NextGen Media Holdings is at the forefront of this transformation. Their approach to integrating new digital formats and platforms offers a unique investment opportunity. Let\'s discuss how this aligns with your strategy. Best, Jessica Clark, BNP Paribas',},
        {entityType: 'T-Mobile USA Inc. for Global Health Outreach', entityTypeUrl: 'www.google.com', date: '07/11/2022', description: 'From: David Brown (Goldman Sachs) To: Emily White (Acrisure) Subject: T-Mobile USA Inc. for Global Health Outreach Body: Emily, T-Mobile\'s recent initiatives in expanding global healthcare access through mobile technology present a novel and socially impactful investment. Their efforts in emerging markets could yield significant returns while contributing to global health solutions. Regards, David Brown, Goldman Sachs',},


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
                recordId: 'a0p8c00000C000GAAR',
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
                /*max-width: 160px !important; commented code for bank interation note column*/
                max-width: 100% !important;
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