import { LightningElement } from 'lwc';

export default class AdvancedGlobalSearch extends LightningElement {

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
    resultText='Advisor';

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
        this.isDeafultGrid = false;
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
        this.isDeafultGrid = false;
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
        this.isDeafultGrid = false;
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
        this.isDeafultGrid = false;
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
        this.isDeafultGrid = false;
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
        this.isDeafultGrid = false;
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
        this.isDataTableInteractions = false;        
        this.isDeafultGrid = false;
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
        this.isDataTableInteractions = false;   
        this.isDeafultGrid = false; //misssing
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);

    }
    //isDataTableReferenceContactClick = false;

    onReferencedContacts(){
        
        const element = this.template.querySelector('[data-id="referencedContacts_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.isDataTableReferenceContactClick = true;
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
        this.isDataTableInteractions = false;   
        this.isDeafultGrid = false;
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
        this.isDataTableInteractions = false;   
        this.isDeafultGrid = false;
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
        this.isDeafultGrid = false;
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
        this.isDeafultGrid = false;
    }
    onInteractionsClick(){
        const element = this.template.querySelector('[data-id="interactions_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        // this.isPreviewIamge = false;
        this.resultText='Interactions';  
        this.isDataTableInteractions = true;   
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
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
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
        { label: 'Description',hideDefaultActions: true, fieldName: 'description', type: 'text'}        
    ];

    companyColumns= [
        { label: 'Account Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true, initialWidth:300,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Description',hideDefaultActions: true, fieldName: 'description', type: 'text'}        
    ];
 //Data Table
    companyDataMain = [
        {entityType: 'TLK Group', description: 'Provider of call center services. The company offers basic upgrades, premium channel and digital upgrades, Internet marketing and post installation satisfaction surveys.', entityTypeUrl: 'www.google.com',},

        {entityType: 'Corporate Call Centre', description: 'Provider of telemarketing call center services in the United States. The company provides trained, licensed and credentialed customer service representatives to the healthcare, insurance, employee benefits, wellness and financial services markets.', entityTypeUrl: 'www.google.com',},

        {entityType: 'L.E.K Consulting Point ', description: 'The company primarily operates in the Services (Non-Financial) industry. L.E.K. Consulting Group Limited was founded in 2017 and is headquartered in London, United Kingdom.', entityTypeUrl: 'www.google.com',}, 
        
        {entityType: 'Houlihan Lokey', description: 'Established in 1972, Houlihan Lokey is an investment banking firm headquartered in Los Angeles, California. Houlihan Lokey serves corporations, institutions, and governments worldwide. The firm advises on mergers and acquisitions, financial restructurings, mezzanine financings, divestitures, and acquisition financings. ', entityTypeUrl: 'www.google.com',},

        {entityType: 'Robert W. Baird', description: 'Founded in 1919, Robert W. Baird & Co is an investment bank headquartered in Milwaukee, Wisconsin. The firm offers a comprehensive range of advisory services for mergers and acquisitions, business valuations, and transition planning to growth-oriented lower and middle-market companies. Baird primarily caters to public and private companies in the greater Midwest and Southeast.', entityTypeUrl: 'www.google.com',}, 

        {entityType: 'Raymond James', description: 'Provider of investment management and financial advisory services based in Toronto, Canada. The company focuses on offering a range of financial adn wealth management services including investment banking, money management, inheritance tax planning, retirement planning and critical illness cover, allowing it to impart unique solutions as per financial situation and needs of individuals and client enterprises.', entityTypeUrl: 'www.google.com',},   

        {entityType: 'Lincoln International', description: 'Founded in 1996, Lincoln International is a global investment banking firm headquartered in Chicago, Illinois. The firm offers advisory services including mergers and acquisitions and capital markets advisory for the mid-market, valuations and fairness opinions,', entityTypeUrl: 'www.google.com',},   

        {entityType: 'William Blair', description: 'Established in 1935 William Blair & Company is a boutique investment banking firm based in Chicago, Illinois. The firm advisory services in the areas of mergers and acquisitions, corporate recapitalizations, fairness opinions, leveraged buyout transactions, etc. William Blair & Company caters to the consumer and retail. financial services, energy, healthcare, manufacturing, industrials, and technology sectors among others.', entityTypeUrl: 'www.google.com',},     

        {entityType: 'Evergreen Advisors', description: 'Evergreen Advisors is an investment banking and corporate advisory firm founded in 2001 and based in Columbia, Maryland. The firm specializes in the areas of exit and liquidity strategies including divestitures, acquisitions, mergers, recapitalizations, debt, joint venture, mezzanine, and management buy-outs. Evergreen caters to the industries such as business products services, healthcare, information technology, cleantech, fintech, life science, and cybersecurity sectors.', entityTypeUrl: 'www.google.com',},  

        {entityType: 'Evergreen Advisors', description: 'Evergreen Advisors is an investment banking and corporate advisory firm founded in 2001 and based in Columbia, Maryland. The firm specializes in the areas of exit and liquidity strategies including divestitures, acquisitions, mergers, recapitalizations, debt, joint venture, mezzanine, and management buy-outs. Evergreen caters to the industries such as business products services, healthcare, information technology, cleantech, fintech, life science, and cybersecurity sectors.', entityTypeUrl: 'www.google.com',},

        {entityType: 'Evergreen Advisors', description: 'Evergreen Advisors is an investment banking and corporate advisory firm founded in 2001 and based in Columbia, Maryland. The firm specializes in the areas of exit and liquidity strategies including divestitures, acquisitions, mergers, recapitalizations, debt, joint venture, mezzanine, and management buy-outs. Evergreen caters to the industries such as business products services, healthcare, information technology, cleantech, fintech, life science, and cybersecurity sectors.', entityTypeUrl: 'www.google.com',},

        {entityType: 'Evergreen Advisors', description: 'Evergreen Advisors is an investment banking and corporate advisory firm founded in 2001 and based in Columbia, Maryland. The firm specializes in the areas of exit and liquidity strategies including divestitures, acquisitions, mergers, recapitalizations, debt, joint venture, mezzanine, and management buy-outs. Evergreen caters to the industries such as business products services, healthcare, information technology, cleantech, fintech, life science, and cybersecurity sectors.', entityTypeUrl: 'www.google.com',},

        {entityType: 'Evergreen Advisors', description: 'Evergreen Advisors is an investment banking and corporate advisory firm founded in 2001 and based in Columbia, Maryland. The firm specializes in the areas of exit and liquidity strategies including divestitures, acquisitions, mergers, recapitalizations, debt, joint venture, mezzanine, and management buy-outs. Evergreen caters to the industries such as business products services, healthcare, information technology, cleantech, fintech, life science, and cybersecurity sectors.', entityTypeUrl: 'www.google.com',},

        {entityType: 'Evergreen Advisors', description: 'Evergreen Advisors is an investment banking and corporate advisory firm founded in 2001 and based in Columbia, Maryland. The firm specializes in the areas of exit and liquidity strategies including divestitures, acquisitions, mergers, recapitalizations, debt, joint venture, mezzanine, and management buy-outs. Evergreen caters to the industries such as business products services, healthcare, information technology, cleantech, fintech, life science, and cybersecurity sectors.', entityTypeUrl: 'www.google.com',},

        {entityType: 'Evergreen Advisors', description: 'Evergreen Advisors is an investment banking and corporate advisory firm founded in 2001 and based in Columbia, Maryland. The firm specializes in the areas of exit and liquidity strategies including divestitures, acquisitions, mergers, recapitalizations, debt, joint venture, mezzanine, and management buy-outs. Evergreen caters to the industries such as business products services, healthcare, information technology, cleantech, fintech, life science, and cybersecurity sectors.', entityTypeUrl: 'www.google.com',},

        {entityType: 'Evergreen Advisors', description: 'Evergreen Advisors is an investment banking and corporate advisory firm founded in 2001 and based in Columbia, Maryland. The firm specializes in the areas of exit and liquidity strategies including divestitures, acquisitions, mergers, recapitalizations, debt, joint venture, mezzanine, and management buy-outs. Evergreen caters to the industries such as business products services, healthcare, information technology, cleantech, fintech, life science, and cybersecurity sectors.', entityTypeUrl: 'www.google.com',},

        {entityType: 'Evergreen Advisors', description: 'Evergreen Advisors is an investment banking and corporate advisory firm founded in 2001 and based in Columbia, Maryland. The firm specializes in the areas of exit and liquidity strategies including divestitures, acquisitions, mergers, recapitalizations, debt, joint venture, mezzanine, and management buy-outs. Evergreen caters to the industries such as business products services, healthcare, information technology, cleantech, fintech, life science, and cybersecurity sectors.', entityTypeUrl: 'www.google.com',},

        {entityType: 'Evergreen Advisors', description: 'Evergreen Advisors is an investment banking and corporate advisory firm founded in 2001 and based in Columbia, Maryland. The firm specializes in the areas of exit and liquidity strategies including divestitures, acquisitions, mergers, recapitalizations, debt, joint venture, mezzanine, and management buy-outs. Evergreen caters to the industries such as business products services, healthcare, information technology, cleantech, fintech, life science, and cybersecurity sectors.', entityTypeUrl: 'www.google.com',},

        {entityType: 'Evergreen Advisors', description: 'Evergreen Advisors is an investment banking and corporate advisory firm founded in 2001 and based in Columbia, Maryland. The firm specializes in the areas of exit and liquidity strategies including divestitures, acquisitions, mergers, recapitalizations, debt, joint venture, mezzanine, and management buy-outs. Evergreen caters to the industries such as business products services, healthcare, information technology, cleantech, fintech, life science, and cybersecurity sectors.', entityTypeUrl: 'www.google.com',},

        {entityType: 'Evergreen Advisors', description: 'Evergreen Advisors is an investment banking and corporate advisory firm founded in 2001 and based in Columbia, Maryland. The firm specializes in the areas of exit and liquidity strategies including divestitures, acquisitions, mergers, recapitalizations, debt, joint venture, mezzanine, and management buy-outs. Evergreen caters to the industries such as business products services, healthcare, information technology, cleantech, fintech, life science, and cybersecurity sectors.', entityTypeUrl: 'www.google.com',},

        {entityType: 'Evergreen Advisors', description: 'Evergreen Advisors is an investment banking and corporate advisory firm founded in 2001 and based in Columbia, Maryland. The firm specializes in the areas of exit and liquidity strategies including divestitures, acquisitions, mergers, recapitalizations, debt, joint venture, mezzanine, and management buy-outs. Evergreen caters to the industries such as business products services, healthcare, information technology, cleantech, fintech, life science, and cybersecurity sectors.', entityTypeUrl: 'www.google.com',},

        {entityType: 'Evergreen Advisors', description: 'Evergreen Advisors is an investment banking and corporate advisory firm founded in 2001 and based in Columbia, Maryland. The firm specializes in the areas of exit and liquidity strategies including divestitures, acquisitions, mergers, recapitalizations, debt, joint venture, mezzanine, and management buy-outs. Evergreen caters to the industries such as business products services, healthcare, information technology, cleantech, fintech, life science, and cybersecurity sectors.', entityTypeUrl: 'www.google.com',},

        {entityType: 'Evergreen Advisors', description: 'Evergreen Advisors is an investment banking and corporate advisory firm founded in 2001 and based in Columbia, Maryland. The firm specializes in the areas of exit and liquidity strategies including divestitures, acquisitions, mergers, recapitalizations, debt, joint venture, mezzanine, and management buy-outs. Evergreen caters to the industries such as business products services, healthcare, information technology, cleantech, fintech, life science, and cybersecurity sectors.', entityTypeUrl: 'www.google.com',},

        {entityType: 'Evergreen Advisors', description: 'Evergreen Advisors is an investment banking and corporate advisory firm founded in 2001 and based in Columbia, Maryland. The firm specializes in the areas of exit and liquidity strategies including divestitures, acquisitions, mergers, recapitalizations, debt, joint venture, mezzanine, and management buy-outs. Evergreen caters to the industries such as business products services, healthcare, information technology, cleantech, fintech, life science, and cybersecurity sectors.', entityTypeUrl: 'www.google.com',},

        {entityType: 'Evergreen Advisors', description: 'Evergreen Advisors is an investment banking and corporate advisory firm founded in 2001 and based in Columbia, Maryland. The firm specializes in the areas of exit and liquidity strategies including divestitures, acquisitions, mergers, recapitalizations, debt, joint venture, mezzanine, and management buy-outs. Evergreen caters to the industries such as business products services, healthcare, information technology, cleantech, fintech, life science, and cybersecurity sectors.', entityTypeUrl: 'www.google.com',},             
    ];

    companyData = [
        {entityType: 'TLK Group', description: 'Provider of call center services. The company offers basic upgrades, premium channel and digital upgrades, Internet marketing and post installation satisfaction surveys.',entityTypeUrl: 'www.google.com'},

        {entityType: 'Corporate Call Centre', description: 'Provider of telemarketing call center services in the United States. The company provides trained, licensed and credentialed customer service representatives to the healthcare, insurance, employee benefits, wellness and financial services markets. It specializes in contact management, business development, healthcare communications, lead generation, appointment setting, customer service, and market research through inbound and outbound communications with business and consumer markets.',entityTypeUrl: 'www.google.com'},

        {entityType: 'L.E.K Consulting Point ', description: 'The company primarily operates in the Services (Non-Financial) industry. L.E.K. Consulting Group Limited was founded in 2017 and is headquartered in London, United Kingdom.',entityTypeUrl: 'www.google.com'}, 

        {entityType: 'Houlihan Lokey', description: 'Established in 1972, Houlihan Lokey is an investment banking firm headquartered in Los Angeles, California. Houlihan Lokey serves corporations, institutions, and governments worldwide. The firm advises on mergers and acquisitions, financial restructurings, mezzanine financings, divestitures, and acquisition financings. In addition, Houlihan Lokey offers services in the areas of portfolio valuation, transaction opinion, intellectual property, financial reporting, real estate valuation, and dispute resolution. The firm caters to aerospace and defense, electrical equipment, BPO or outsource services, construction, and engineering, environmental services, logistics, security services, government, accessories, home furnishings, food products, personal products, media, hospitality, education, real estate, transportation, energy, financial services, healthcare, and information technology sectors.',entityTypeUrl: 'www.google.com'},

        {entityType: 'Robert W. Baird', description: 'Founded in 1919, Robert W. Baird & Co is an investment bank headquartered in Milwaukee, Wisconsin. The firm offers a comprehensive range of advisory services for mergers and acquisitions, business valuations, and transition planning to growth-oriented lower and middle-market companies. Baird primarily caters to public and private companies in the greater Midwest and Southeast.',entityTypeUrl: 'www.google.com'}
    ];

    data_instition = [
        // {entityType: 'TLK Group', description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',},
        // {entityType: 'Corporate Call Centre', description: 'Lorem Ipsum is simply dummy text of the printing',},
        // {entityType: 'L.E.K Consulting Point ', description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',}, 
        // {entityType: 'Houlihan Lokey', description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry',},
        // {entityType: 'Robert W. Baird', description: 'Lorem Ipsum is simply dummy text of the printing',},        
    ];

    columns_instition = [
        { label: 'Account Name',fieldName: 'entityType',type: 'url', hideDefaultActions: true,initialWidth:400, cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Description', fieldName: 'description',hideDefaultActions: true, type: 'text'}        
    ];

    //Data Table
    data_Intermediatorymain = [
        {entityType: 'TLK Group', description: 'Provider of call center services. The company offers basic upgrades, premium channel and digital upgrades, Internet marketing and post installation satisfaction surveys.', entityTypeUrl: 'www.google.com',},

        {entityType: 'Corporate Call Centre', description: 'Provider of telemarketing call center services in the United States. The company provides trained, licensed and credentialed customer service representatives to the healthcare, insurance, employee benefits, wellness and financial services markets. It specializes in contact management, business development, healthcare communications, lead generation, appointment setting, customer service, and market research through inbound and outbound communications with business and consumer markets.', entityTypeUrl: 'www.google.com',},

        {entityType: 'L.E.K Consulting Point ', description: 'The company primarily operates in the Services (Non-Financial) industry. L.E.K. Consulting Group Limited was founded in 2017 and is headquartered in London, United Kingdom.', entityTypeUrl: 'www.google.com',}, 

        {entityType: 'Houlihan Lokey', description: 'Established in 1972, Houlihan Lokey is an investment banking firm headquartered in Los Angeles, California. Houlihan Lokey serves corporations, institutions, and governments worldwide. The firm advises on mergers and acquisitions, financial restructurings, mezzanine financings, divestitures, and acquisition financings. In addition, Houlihan Lokey offers services in the areas of portfolio valuation, transaction opinion, intellectual property, financial reporting, real estate valuation, and dispute resolution. The firm caters to aerospace and defense, electrical equipment, BPO or outsource services, construction, and engineering, environmental services, logistics, security services, government, accessories, home furnishings, food products, personal products, media, hospitality, education, real estate, transportation, energy, financial services, healthcare, and information technology sectors.', entityTypeUrl: 'www.google.com',},

        {entityType: 'Robert W. Baird', description: 'Founded in 1919, Robert W. Baird & Co is an investment bank headquartered in Milwaukee, Wisconsin. The firm offers a comprehensive range of advisory services for mergers and acquisitions, business valuations, and transition planning to growth-oriented lower and middle-market companies. Baird primarily caters to public and private companies in the greater Midwest and Southeast.', entityTypeUrl: 'www.google.com',}, 

        {entityType: 'Raymond James', description: 'Provider of investment management and financial advisory services based in Toronto, Canada. The company focuses on offering a range of financial adn wealth management services including investment banking, money management, inheritance tax planning, retirement planning and critical illness cover, allowing it to impart unique solutions as per financial situation and needs of individuals and client enterprises.', entityTypeUrl: 'www.google.com',}, 

        {entityType: 'Lincoln International', description: 'Founded in 1996, Lincoln International is a global investment banking firm headquartered in Chicago, Illinois. The firm offers advisory services including mergers and acquisitions and capital markets advisory for the mid-market, valuations and fairness opinions, and joint ventures and partnering advisory services. Lincoln International caters to aerospace and defense, automotive and truck, building and infrastructure, business services, chemicals, consumer, distribution, electronics, energy and power, financial institutions, food and beverage, healthcare, industrials, packaging, and media industries.', entityTypeUrl: 'www.google.com',},        

        {entityType: 'William Blair', description: 'Established in 1935 William Blair & Company is a boutique investment banking firm based in Chicago, Illinois. The firm advisory services in the areas of mergers and acquisitions, corporate recapitalizations, fairness opinions, leveraged buyout transactions, etc. William Blair & Company caters to the consumer and retail. financial services, energy, healthcare, manufacturing, industrials, and technology sectors among others.', entityTypeUrl: 'www.google.com',},   

        {entityType: 'Evergreen Advisors', description: 'Evergreen Advisors is an investment banking and corporate advisory firm founded in 2001 and based in Columbia, Maryland. The firm specializes in the areas of exit and liquidity strategies including divestitures, acquisitions, mergers, recapitalizations, debt, joint venture, mezzanine, and management buy-outs. Evergreen caters to the industries such as business products services, healthcare, information technology, cleantech, fintech, life science, and cybersecurity sectors.', entityTypeUrl: 'www.google.com',},               
    ];
    data_Intermediatory = [
        {entityType: 'TLK Group', description: 'Provider of call center services. The company offers basic upgrades, premium channel and digital upgrades, Internet marketing and post installation satisfaction surveys.', entityTypeUrl: 'www.google.com',},

        {entityType: 'Corporate Call Centre', description: 'Provider of telemarketing call center services in the United States. The company provides trained, licensed and credentialed customer service representatives to the healthcare, insurance, employee benefits, wellness and financial services markets. It specializes in contact management, business development, healthcare communications, lead generation, appointment setting, customer service, and market research through inbound and outbound communications with business and consumer markets.', entityTypeUrl: 'www.google.com',},

        {entityType: 'L.E.K Consulting Point ', description: 'The company primarily operates in the Services (Non-Financial) industry. L.E.K. Consulting Group Limited was founded in 2017 and is headquartered in London, United Kingdom.', entityTypeUrl: 'www.google.com',}, 

        {entityType: 'Houlihan Lokey', description: 'Established in 1972, Houlihan Lokey is an investment banking firm headquartered in Los Angeles, California. Houlihan Lokey serves corporations, institutions, and governments worldwide. The firm advises on mergers and acquisitions, financial restructurings, mezzanine financings, divestitures, and acquisition financings. In addition, Houlihan Lokey offers services in the areas of portfolio valuation, transaction opinion, intellectual property, financial reporting, real estate valuation, and dispute resolution. The firm caters to aerospace and defense, electrical equipment, BPO or outsource services, construction, and engineering, environmental services, logistics, security services, government, accessories, home furnishings, food products, personal products, media, hospitality, education, real estate, transportation, energy, financial services, healthcare, and information technology sectors.', entityTypeUrl: 'www.google.com',},

        {entityType: 'Robert W. Baird', description: 'Founded in 1919, Robert W. Baird & Co is an investment bank headquartered in Milwaukee, Wisconsin. The firm offers a comprehensive range of advisory services for mergers and acquisitions, business valuations, and transition planning to growth-oriented lower and middle-market companies. Baird primarily caters to public and private companies in the greater Midwest and Southeast.', entityTypeUrl: 'www.google.com', entityTypeUrl: 'www.google.com',}
    ];

    columns_Intermediatory = [
        { label: 'Account Name', fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',initialWidth:300, cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Description', fieldName: 'description',hideDefaultActions: true, type: 'text'}        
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
        { label: 'Account Name', fieldName: 'entityTypeUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Description', fieldName: 'description',hideDefaultActions: true, type: 'text'}        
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
        { label: 'Account Name', fieldName: 'entityTypeUrl', hideDefaultActions: true,type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Description', fieldName: 'description', hideDefaultActions: true,type: 'text'}        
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
        { label: 'Account Name', fieldName: 'entityTypeUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Description', fieldName: 'description',hideDefaultActions: true, type: 'text'}        
    ];

    //Data Table
    data_contact = [
        {entityType: 'Dan Quigley', entityTypeUrl: 'www.google.com', fieldName: 'stage', description: 'Mr. Dan Quigley serves as Chief Operating Officer & Chief Financial Officer at USA800.',},
        {entityType: 'Mike Douglas', entityTypeUrl: 'www.google.com', fieldName: 'stage', description: 'Mr. Mike Douglas serves as Chief Information Officer at USA800.',},
        {entityType: 'Tom Davis', entityTypeUrl: 'www.google.com', fieldName: 'stage', description: 'Mr. Tom Davis serves as President & Chief Executive Officer at USA800.',}, 
        {entityType: 'Chin Panyda', entityTypeUrl: 'www.google.com', fieldName: 'stage', description: 'Mr. Pandya is a Director in Houlihan Lokey’s Business Services Group. He specializes in advising clients in the IT and BPO industries on sellside and buyside M&A, debt and equity financings, strategic alternatives assessments, and valuations. ',},
        {entityType: 'Danny Gross', entityTypeUrl: 'www.google.com', fieldName: 'stage', description: 'Donnie Gross serves as Chief Executive Officer at TLK Group.',},        
    ];

    columns_contact = [
        { label: 'Contacts Name',initialWidth:300, hideDefaultActions: true,fieldName: 'entityTypeUrl', type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Account Name',initialWidth:300, fieldName: 'entityTypeUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Description', fieldName: 'description',hideDefaultActions: true, type: 'text'}    
    ];

    //Data Table
    data_deal = [
        {entityType: 'Project Morada', entityTypeUrl: 'www.google.com', stage: 'Closed', description: 'Purchase of BPO Platform company ResultsCX',},
        {entityType: 'Project Cue', entityTypeUrl: 'www.google.com', stage: 'Closed', description: 'Merger of Portfolio Company ResultsCX and TLK Group',},
        {entityType: 'Project Pearl', entityTypeUrl: 'www.google.com', stage: 'Closed', description: 'Add-On Puchase of USA 800 and bolted on to ResultsCX',}, 
        {entityType: 'Project Capitol', entityTypeUrl: 'www.google.com', stage: 'Closed', description: 'Add-On Puchase of Device Bits and bolted on to ResultsCX',},
        {entityType: 'Project Avis', entityTypeUrl: 'www.google.com', stage: 'Declined', description: 'BPO firm that does not fit our Investment Strategy and Thesis',},        
               
    ];

    columns_deal = [
        { label: 'Deals Name',initialWidth:300, fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Stage Pipeline',initialWidth:180, fieldName: 'stage',hideDefaultActions: true, type: 'text'},
        { label: 'Description', fieldName: 'description',hideDefaultActions: true, type: 'text'}    
    ];

     //Data Table
    data_interaction = [
        {entityType: 'Chin Pandya Meeting', entityTypeUrl: 'www.google.com', date: '03/09/2022', description: 'Purchase of BPO Platform company ResultsCX',},
        {entityType: 'Chin Pandya Meeting', entityTypeUrl: 'www.google.com', date: '03/09/2022', description: 'Merger of Portfolio Company ResultsCX and TLK Group',},
        {entityType: 'Chin Pandya Meeting', entityTypeUrl: 'www.google.com', date: '03/09/2022', description: 'Add-On Puchase of USA 800 and bolted on to ResultsCX',}, 
        {entityType: 'Chin Pandya Meeting', entityTypeUrl: 'www.google.com', date: '03/09/2022', description: 'Add-On Puchase of Device Bits and bolted on to ResultsCX',},
    ];

    column_interaction = [
        { label: 'Date',initialWidth:180, fieldName: 'date',hideDefaultActions: true, type: 'text'},
        { label: 'Subject',initialWidth:300, fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},      
        { label: 'Comments', fieldName: 'description',hideDefaultActions: true, type: 'text'}    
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
    data_referencedAccounts = [
        { description: 'Chin Pandya Meeting',entityType: 'TLK Group', entityTypeUrl: 'www.google.com', stage: 'Closed',peoplename:'Project Rosario, Project Friday, Project Odyssey, Project Concentration, Project Nitro',referencesname:'Project Rosario, Project Friday, Project Odyssey, Project Concentration, Project Nitro', people: 'Check',referencesname:'Click' },
        { description: 'Chin Pandya Meeting',entityType: 'USA 800', entityTypeUrl: 'www.google.com', stage: 'Closed',people: 'Check',referencesname:'Click'},
        { description: 'Chin Pandya Meeting',entityType: 'ResultsCX', entityTypeUrl: 'www.google.com', stage: 'Closed',people: 'Check',referencesname:'Click'},        
    ];

    columns_referencedAccounts = [
        { label: 'Subject', fieldName: 'entityTypeUrl',type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},  
        { label: 'Comments',initialWidth:350, fieldName: 'description',hideDefaultActions: true ,type: 'text',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},  
        { label: 'People', fieldName: 'people', type: 'button',hideDefaultActions: true,variant: 'base',typeAttributes: {label: {fieldName: 'people', }, variant: 'base', target: '_blank', tooltip: {fieldName: 'people'}}},
        { label: 'References', fieldName: 'referencesname',hideDefaultActions: true, type: 'button',variant: 'base',typeAttributes: {label: {fieldName: 'referencesname', }, variant: 'base', target: '_blank', tooltip: {fieldName: 'referencesname'}}},
           
    ];

     //Data Table
    data_ReferencedContact = [
        {description: 'Call',entityType: 'TLK Group', entityTypeUrl: 'www.google.com', stage: 'Closed', people: 'Check CheckCheck Check Check Check Check Check Check Check',referencesname:'Click'},
        { description: 'Management Meeting',entityType: 'Corporate Call Centre', entityTypeUrl: 'www.google.com', stage: 'Closed',people: 'Check',referencesname:'Click'},
        { description: 'Email: Follow-up',entityType: 'L.E.K Consulting Point ', entityTypeUrl: 'www.google.com', stage: 'Closed',people: 'Check',referencesname:'Click'},         
    ];

    columns_ReferencedContact = [
        { label: 'Subject', fieldName: 'entityTypeUrl',type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},  
        { label: 'Comments',initialWidth:350, fieldName: 'description',hideDefaultActions: true ,type: 'text',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},       
        { label: 'People', fieldName: 'people', type: 'button',hideDefaultActions: true,variant: 'base',typeAttributes: {label: {fieldName: 'people', }, variant: 'base', target: '_blank', tooltip: {fieldName: 'people'}}},
        { label: 'References', fieldName: 'referencesname', type: 'button',hideDefaultActions: true,variant: 'base',typeAttributes: {label: {fieldName: 'referencesname', }, variant: 'base', target: '_blank', tooltip: {fieldName: 'referencesname'}}},   
    ];

    //This fuction used for styling
    renderedCallback() {
        console.log(this.isRendered);
        this.isRendered = true;
        const style = document.createElement('style');
        style.innerText = `.tabhead span.slds-truncate {
            display:block !important;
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
            @media only screen and (min-device-width: 1480px) and (max-device-width: 1550px) {
            .slds-table_header-fixed_container.slds-scrollable_x{
                overflow-x: hidden;
            }}`;

        try {
            this.template.querySelector('.main-Container').appendChild(style);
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

    isCollapse = true;
    isExpand = false;
    isExpandCollapseBox = false;

    isExpandCollapseSection(){
       if(this.isCollapse === true){
        this.isCollapse = false;
        this.isExpand = true;
        this.isExpandCollapseBox = true;
       }
       else{
        this.isCollapse = true;
        this.isExpand = false;
        this.isExpandCollapseBox = false;
       }
    }

    value = 'deal';

    get options() {
        return [
            { label: 'New', value: 'new' },
            { label: 'Deal', value: 'deal' },
            { label: 'Finished', value: 'finished' },
        ];
    }

    myAddRow(){
        const varLayoutItem = this.template.querySelector('[data-id="myLayoutItem"]');
        const varLayout = this.template.querySelector('[data-id="myLayout"]');
        const clone = varLayout.cloneNode(true);
        varLayoutItem.appendChild(clone);
    }    

}