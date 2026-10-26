import { LightningElement, api, track } from 'lwc';
import Capstone_Partners_BPO	 from '@salesforce/resourceUrl/Capstone_Partners_BPO';
import { NavigationMixin } from 'lightning/navigation';
export default class LandingPageThemeChild1 extends NavigationMixin(LandingPageThemeChild1) {
    Capstone_Partners_BPO_url = Capstone_Partners_BPO;
   @api recordId;

    isDeafultGrid = false;
    isCustomeExpManagement = false;
    isadvisorable = false;
    isCompanyTable = false; 
    isInstitutions = false;
    isDataTableIntermediaryClick = false;
    isLenders = false;
    isLimitedPartner  = false;
    isPortfolioCompany = false;  
    isDataTableContactClick = false;
    isDataTableDealClick = false;
    isFundsDataTable = false;
    isDataTableFundraising = false;
    isPreviewIamge = false;
    addDisableinter = true;
    isDataTableClipClick = false;
    isDataTableThemeClick = false;
    isDataTableFilesClick = false;
    isCompaniesGPO = false;
    isCompaniesCX = false;
    isintermediaryGpo = false;
    isintermediaryCX = false;
    isDataTableServiceProvider = false;
    resultText='Advisor';
    @track refreshCheck = false;
    isCategoriesOne = false;
    isCategoriesTwo = false;

    addThemeRecordPop(){
        const objChild = this.template.querySelector('c-add-Record-To-Theme');
        objChild.openModal();
    }
    
    onAllClick(){
        this.isDeafultGrid = true;
        this.isadvisorable = false;
        this.isCompanyTable = false; 
        this.isInstitutions = false;
        this.isDataTableIntermediaryClick = false;
        this.isLenders = false;
        this.isLimitedPartner  = false;
        this.isPortfolioCompany = false; 
        this.isDataTableContactClick = false; 
        this.isDataTableDealClick = false;
        this.isFundsDataTable = false;
        this.isDataTableFundraising = false;
        this.isPreviewIamge = false;  
        this.isDataTableThemeClick = false;
        this.isDataTableFilesClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableServiceProvider = false;
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);
    }

    onAdvisorClick(){
        const element = this.template.querySelector('[data-id="advisor_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.resultText='Advisor';

        this.isDeafultGrid = false;
        this.isadvisorable = true; 
        this.isCompanyTable = false;
        this.isInstitutions = false; 
        this.isDataTableIntermediaryClick = false;  
        this.isLenders = false; 
        this.isLimitedPartner  = false;
        this.isPortfolioCompany = false;   
        this.isDataTableContactClick = false;
        this.isDataTableDealClick = false; 
        this.isFundsDataTable = false;
        this.isDataTableFundraising = false;
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;
        this.isDataTableThemeClick = false;
        this.isDataTableFilesClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableServiceProvider = false;
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);

    }

    onCompanyClcik(){
        const element = this.template.querySelector('[data-id="company_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.resultText='Company';

        this.isCompanyTable = true;
        this.isDeafultGrid = false;
        this.isadvisorable = false; 
        this.isInstitutions = false;
        this.isDataTableIntermediaryClick = false;
        this.isLenders = false;
        this.isLimitedPartner  = false;
        this.isPortfolioCompany = false;  
        this.isDataTableContactClick = false;
        this.isDataTableDealClick = false;
        this.isFundsDataTable = false;
        this.isDataTableFundraising = false;
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;
        this.isDataTableThemeClick = false;
        this.isDataTableFilesClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableServiceProvider = false;
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);
    }

    onInteractionsClcik(){
        const element = this.template.querySelector('[data-id="interactions_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.resultText='Interactions';

        this.isCompanyTable = true;
        this.isDeafultGrid = false;
        this.isadvisorable = false; 
        this.isInstitutions = false;
        this.isDataTableIntermediaryClick = false;
        this.isLenders = false;
        this.isLimitedPartner  = false;
        this.isPortfolioCompany = false;  
        this.isDataTableContactClick = false;
        this.isDataTableDealClick = false;
        this.isFundsDataTable = false;
        this.isDataTableFundraising = false;
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;
        this.isDataTableThemeClick = false;
        this.isDataTableFilesClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableServiceProvider = false;
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);
    }

    onInstitutionClick(){
        const element = this.template.querySelector('[data-id="institution_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        
        this.isInstitutions = true;
        this.isCompanyTable = false;
        this.isDeafultGrid = false;
        this.isadvisorable = false;
        this.isDataTableIntermediaryClick = false;
        this.isLenders = false;
        this.isLimitedPartner  = false;
        this.isPortfolioCompany = false; 
        this.isDataTableContactClick = false; 
        this.isDataTableDealClick = false;
        this.isFundsDataTable = false;
        this.isDataTableFundraising = false;
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;
        this.isDataTableThemeClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableFilesClick = false;
        this.isDataTableServiceProvider = false;
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);
    }

    onIntermedediaryClick(){
        const element = this.template.querySelector('[data-id="intermdiary_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.resultText='Intermediary';

        this.isDataTableIntermediaryClick = true;
        this.isInstitutions = false;
        this.isCompanyTable = false;
        this.isDeafultGrid = false;
        this.isadvisorable = false;
        this.isLenders = false;
        this.isLimitedPartner  = false;
        this.isPortfolioCompany = false;  
        this.isDataTableContactClick = false;
        this.isDataTableDealClick = false;
        this.isFundsDataTable = false;
        this.isDataTableFundraising = false;
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;
        this.isDataTableThemeClick = false;
        this.isDataTableFilesClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableServiceProvider = false;
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);
        
    }

    onLenderDataTableClick(){
        const element = this.template.querySelector('[data-id="lender_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.resultText='Lenders';

        this.isLenders = true;
        this.isDataTableIntermediaryClick = false;
        this.isInstitutions = false;
        this.isCompanyTable = false;
        this.isDeafultGrid = false;
        this.isadvisorable = false;
        this.isLimitedPartner  = false;
        this.isPortfolioCompany = false; 
        this.isDataTableContactClick = false; 
        this.isDataTableDealClick = false;
        this.isFundsDataTable = false;
        this.isDataTableFundraising = false;
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;
        this.isDataTableThemeClick = false;
        this.isDataTableFilesClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableServiceProvider = false;
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);

    }

    onLimitedPartnerClick(){
        const element = this.template.querySelector('[data-id="limitedPartner_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.resultText='Limited Partners';

        this.isLimitedPartner  = true;
        this.isLenders = false;
        this.isDataTableIntermediaryClick = false;
        this.isInstitutions = false;
        this.isCompanyTable = false;
        this.isDeafultGrid = false;
        this.isadvisorable = false;  
        this.isPortfolioCompany = false;
        this.isDataTableContactClick = false;     
        this.isDataTableDealClick = false; 
        this.isFundsDataTable = false;
        this.isDataTableFundraising = false;
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;
        this.isDataTableThemeClick = false;
        this.isDataTableFilesClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableServiceProvider = false;
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);
               
    }
    
    onPortfolioCompanyClick(){
        const element = this.template.querySelector('[data-id="portfolioCompany_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.resultText='Portfolio Companies';

        this.isPortfolioCompany = true;
        this.isLimitedPartner  = false;
        this.isLenders = false;
        this.isDataTableIntermediaryClick = false;
        this.isInstitutions = false;
        this.isCompanyTable = false;
        this.isDeafultGrid = false;
        this.isadvisorable = false; 
        this.isDataTableContactClick = false;
        this.isDataTableDealClick = false;
        this.isFundsDataTable = false;
        this.isDataTableFundraising = false;
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;
        this.isDataTableThemeClick = false;
        this.isDataTableFilesClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableServiceProvider = false;
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);

    }

    onContactClick(){
        const element = this.template.querySelector('[data-id="contact_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.resultText='Contact';

        this.isDataTableContactClick = true;
        this.isPortfolioCompany = false;
        this.isLimitedPartner  = false;
        this.isLenders = false;
        this.isDataTableIntermediaryClick = false;
        this.isInstitutions = false;
        this.isCompanyTable = false;
        this.isDeafultGrid = false;
        this.isadvisorable = false; 
        this.isDataTableDealClick = false;
        this.isFundsDataTable = false;
        this.isDataTableFundraising = false;
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;
        this.isDataTableThemeClick = false;
        this.isDataTableFilesClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableServiceProvider = false;
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);

    }

    onServiceProviderClick(){
        const element = this.template.querySelector('[data-id="serviceProvider_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.resultText='Service Provider';
        this.isDataTableServiceProvider = true;
        this.isDataTableContactClick = false;
        this.isPortfolioCompany = false;
        this.isLimitedPartner  = false;
        this.isLenders = false;
        this.isDataTableIntermediaryClick = false;
        this.isInstitutions = false;
        this.isCompanyTable = false;
        this.isDeafultGrid = false;
        this.isadvisorable = false; 
        this.isDataTableDealClick = false;
        this.isFundsDataTable = false;
        this.isDataTableFundraising = false;
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;
        this.isDataTableThemeClick = false;
        this.isDataTableFilesClick = false;
        this.isDataTableClipClick = false;
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);

    }

    onDealClick(){
        const element = this.template.querySelector('[data-id="deal_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.resultText='Deal';
        this.isDataTableDealClick = true;
        this.isDataTableContactClick = false;
        this.isPortfolioCompany = false;
        this.isLimitedPartner  = false;
        this.isLenders = false;
        this.isDataTableIntermediaryClick = false;
        this.isInstitutions = false;
        this.isCompanyTable = false;
        this.isDeafultGrid = false;
        this.isadvisorable = false;
        this.isFundsDataTable = false;
        this.isDataTableFundraising = false;
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;
        this.isDataTableThemeClick = false;
        this.isDataTableFilesClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableServiceProvider = false;
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);

    }

    onFundClick(){
        const element = this.template.querySelector('[data-id="fund_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.resultText='Fund';
        this.isPreviewIamge = false;
        this.isFundsDataTable = true;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isPortfolioCompany = false;
        this.isLimitedPartner  = false;
        this.isLenders = false;
        this.isDataTableIntermediaryClick = false;
        this.isInstitutions = false;
        this.isCompanyTable = false;
        this.isDeafultGrid = false;
        this.isadvisorable = false;
        this.isDataTableFundraising = false; 
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;
        this.isDataTableThemeClick = false;
        this.isDataTableFilesClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableServiceProvider = false;
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);
    }


    onFundraisingClick(){
        const element = this.template.querySelector('[data-id="fundraising_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.resultText='Fundraisings';
        this.isPreviewIamge = false;
        this.isDataTableFundraising = true;
        this.isFundsDataTable = false;
        this.isDataTableDealClick = false;
        this.isDataTableContactClick = false;
        this.isPortfolioCompany = false;
        this.isLimitedPartner  = false;
        this.isLenders = false;
        this.isDataTableIntermediaryClick = false;
        this.isInstitutions = false;
        this.isCompanyTable = false;
        this.isDeafultGrid = false;
        this.isadvisorable = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;
        this.isDataTableThemeClick = false;
        this.isDataTableFilesClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableServiceProvider = false;
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);
    }
   
    onThemClcik(){
        const element = this.template.querySelector('[data-id="themes_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
        this.resultText='theme'; 
        this.isDataTableThemeClick = true;
        this.isDataTableClipClick = false;
        this.isDataTableContactClick = false;
        this.isPortfolioCompany = false;
        this.isLimitedPartner  = false;
        this.isLenders = false;
        this.isDataTableIntermediaryClick = false;
        this.isInstitutions = false;
        this.isCompanyTable = false;
        this.isDeafultGrid = false;
        this.isadvisorable = false; 
        this.isDataTableDealClick = false;
        this.isFundsDataTable = false;
        this.isDataTableFundraising = false;
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;
        this.isDataTableFilesClick = false;
        this.isDataTableClipClick = false;
        this.isDataTableServiceProvider = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }
    
    onClipsClick(){
        const element = this.template.querySelector('[data-id="clips_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.resultText='clips';
        this.isDataTableClipClick = true;
        this.isDataTableThemeClick = false;
        this.isDataTableContactClick = false;
        this.isPortfolioCompany = false;
        this.isLimitedPartner  = false;
        this.isLenders = false;
        this.isDataTableIntermediaryClick = false;
        this.isInstitutions = false;
        this.isCompanyTable = false;
        this.isDeafultGrid = false;
        this.isadvisorable = false; 
        this.isDataTableDealClick = false;
        this.isFundsDataTable = false;
        this.isDataTableFundraising = false;
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;
        this.isDataTableFilesClick = false;
        this.isDataTableServiceProvider = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onFilesClick(){
        const element = this.template.querySelector('[data-id="Files_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.resultText='Files';
        this.isDataTableFilesClick = true;
        this.isDataTableClipClick = false;
        this.isDataTableThemeClick = false;
        this.isDataTableContactClick = false;
        this.isPortfolioCompany = false;
        this.isLimitedPartner  = false;
        this.isLenders = false;
        this.isDataTableIntermediaryClick = false;
        this.isInstitutions = false;
        this.isCompanyTable = false;
        this.isDeafultGrid = false;
        this.isadvisorable = false; 
        this.isDataTableDealClick = false;
        this.isFundsDataTable = false;
        this.isDataTableFundraising = false;
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;
        this.isDataTableServiceProvider = false;

        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    chckBoxAdvisor = true;
    cancelSave = false;
    backtoOrignaladv(){
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.AdvisorClick();
        this.CompanyClick();
        this.DealClick();
        this.ContactClick();
        this.PortfolioClick();
        this.LenderClick();
        this.IntermediaryClick();
        this.InstitutionsClick();
        this.PortfolioCompaniesClick();
        this.LimitedPartnersClick();
        this.LenderssClick();
        this.ThemesClick();
        this.ServiceProviderClick();
        this.ClipsClick();
        this.FilesClick();
        this.addDisableinter = true;
        
    }
    
    delAdvisor(event){
        this.onAdvisorClick();
       

        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false; 
    }
   
    AdvisorClick(){
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="advisor_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }
    CompanyClick(){
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="company_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;
    }
    DealClick(){
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="deal_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;
    }
    ContactClick(){
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="contact_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }
    PortfolioClick(){
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="portfolioCompany_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }
    LenderClick(){
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="lender_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }
    IntermediaryClick(){
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="intermdiary_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }
    InstitutionsClick(){
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="institution_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }
    PortfolioCompaniesClick(){
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="portfolioCompany_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }
    LimitedPartnersClick(){
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="limitedPartner_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }
    LenderssClick(){
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="lender_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }
    ThemesClick(){
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="themes_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }

    ServiceProviderClick(){
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="serviceProvider_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }

    ClipsClick(){
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="clips_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }
    FilesClick(){
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="Files_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }
    chckBoxComp = true;
    delCompanies(){
        this.onCompanyClcik();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
        
    }
    delInstitution(){
        this.onInstitutionClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    delIntermediary(){
        this.onIntermedediaryClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    delLenders(){
        this.onLenderDataTableClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    delLimitedPartners(){
        this.onLimitedPartnerClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    delPortfolioCompanies(){
        this.onPortfolioCompanyClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    delContacts(){
        this.onContactClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    delDeals(){
        this.onDealClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    delThemes(){
        this.onThemClcik();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    myServiceProvider(){
        this.onServiceProviderClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    delClips(){
        this.onClipsClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    delFiles(){
        this.onFilesClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    handleContactRow(event){
        // alert('Hi');
        if(event.detail.action.name==='interactionnameType') {
            const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
            objChild.openModal();
        }
        else if(event.detail.action.name==='lognote'){
            const objChild = this.template.querySelector('c-view-call-popup');
            objChild.openModal();
        }
        else  if(event.detail.action.name==='clipName') {

            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_clipHomeTheme();
        }
    }
    handleViewAction(event){
        (event.detail.action.name==='viewall') 
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);
    }

    connectedCallback(){

        if (this.recordId == '0O8a00000jnK3JEAU') {
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;

            this.isCategoriesOne = true;
            this.isCategoriesTwo = false;
            

            this.companyData = [
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Senture', entityTypeUrl:'www.google.com', descriptionType: 'Provider of consulting services intended for wireline/wireless telecommunication, broadband, cable/MSO and satellite service providers. The company focuses on simplifying complex internal processes for large enterprises through its business process outsourcing, software and IT consulting capabilities, thereby delivering innovation and savings to its customers.', descriptionUrl: 'www.google.com', entityType1: 'Private Company', lastInteractionDate: '10/19/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'From: rlozano@cirruscapitals.com \nTo: dcollinger@ssi.com \nCc: lmurphy@cirruscapitals.com ; tpaiva@tlk.com \n\nHi Del Collinger, \n\nVery happy to catch on these topics. Are you free on Monday? My schedule is \nrelatively flexible that day - please suggest a time that works for you. \n\nThank you, \nDel \n\nRobert Lozano \nPartner, Cirrus Capital', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/10/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Accusite Surgical', entityTypeUrl:'www.google.com', descriptionType: 'Provider of equipment, supplies and support for cataract surgery in the United States The company offers a range of services including surgery equipment, inventory supplies, certified medical professionals, maintenance and repairs and patient education resources, enabling surgeons, ambulatory surgical centers and hospitals to have exactly what\'s needed, eliminating waste from expired and unused supplies.', descriptionUrl: 'www.google.com', entityType1: 'Private Company', lastInteractionDate: '07/15/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'From: lmurphy@cirruscapitals.com \nTo: dstreiler@accusitesurgical.com \nDarren, \n\nDo you have time next week to discuss a divestiture opportunity from Corporate Call Centre? \n\nThanks, \n\nRob \n\nRobert Lozano \nPartner, Cirrus Capital', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/10/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Bridge Business Consulting', entityTypeUrl:'www.google.com', descriptionType: 'Provider of data and analytics services intended to serve various industries. The company provides professional consulting services specialized in data and analytics with a focus on data strategy, data engineering, analytics, AI and data management.', descriptionUrl: 'www.google.com', entityType1: 'Private Company', lastInteractionDate: '08/11/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'From: lmurphy@cirruscapitals.com \nTo: tpaiva@bridgebuscon.com \nTiago, \n\nDo you have time next week to discuss a divestiture opportunity from TalkDesk? \n\nThanks, \n\nRob \n\nRobert Lozano \nPartner, Cirrus Capital', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/10/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Elite-Medical', entityTypeUrl:'www.google.com', descriptionType: 'Manufacturer of private-label medical devices intended to provide orthopedic instruments and implants to original equipment manufacturers. The company\'s manufacturing capabilities include multi-axis milling, turning, machining, metal finishing and specialty coatings, thereby enabling clients to plan, implement and optimize the manufacturing and delivery of medical devices.', descriptionUrl: 'www.google.com', entityType1: 'Private Company', lastInteractionDate: '10/20/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'From: lmurphy@cirruscapitals.com \nTo: gsharma@elitemedical.com \n\nHi Gaurav, \n\nHope all is well. \n\nIt has been awhile since we last connected. \n\nI was hoping to find time for a brief catch up call this week or next. \n\nInterested to hear how things have been on your end and latest with respect to m&a and strategy plans as we head into 2023. \n\nWe continue to maintain a vast array of active and interested buyers for any divestitures which you are currently or may consider and am interested if there is any update at this time. \n\nI look forward to catching up. \n\nBest, \nLauren', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/10/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'PayGroup (Human Capital Services)', entityTypeUrl:'www.google.com', descriptionType: 'PayGroup Ltd is a Software as a Service (SaaS) company that provides business process outsourcing and cloud-based human capital management solutions to multinational companies. It provides payroll outsourcing services. The group operates into three segments namely PayAsia, Astute and India. The company offers payroll consulting, implementation and process, compliance and compliance, lodgement, and human resource management services.', descriptionUrl: 'www.google.com', entityType1: 'Private Company', lastInteractionDate: '08/31/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'From: lmurphy@cirruscapitals.com \nTo: jeffrey.milton@paygroup.co.uk \n\nHi Jeffrey, \n\nHope all is well. \n\nIt has been awhile since we last connected. \n\nI was hoping to find time for a brief catch up call this week or next. \n\nInterested to hear how things have been on your end and latest with respect to m&a and strategy plans as we head into 2023. \n\nI look forward to catching up. \n\nBest, \nLauren', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/10/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
                
            ];
            this.companyDataMain = [
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Senture', entityTypeUrl:'www.google.com', descriptionType: 'Provider of consulting services intended for wireline/wireless telecommunication, broadband, cable/MSO and satellite service providers. The company focuses on simplifying complex internal processes for large enterprises through its business process outsourcing, software and IT consulting capabilities, thereby delivering innovation and savings to its customers.', descriptionUrl: 'www.google.com', entityType1: 'Private Company', lastInteractionDate: '10/19/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'From: rlozano@cirruscapitals.com \nTo: dcollinger@ssi.com \nCc: lmurphy@cirruscapitals.com ; tpaiva@tlk.com \n\nHi Del Collinger, \n\nVery happy to catch on these topics. Are you free on Monday? My schedule is \nrelatively flexible that day - please suggest a time that works for you. \n\nThank you, \nDel \n\nRobert Lozano \nPartner, Cirrus Capital', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/10/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Accusite Surgical', entityTypeUrl:'www.google.com', descriptionType: 'Provider of equipment, supplies and support for cataract surgery in the United States The company offers a range of services including surgery equipment, inventory supplies, certified medical professionals, maintenance and repairs and patient education resources, enabling surgeons, ambulatory surgical centers and hospitals to have exactly what\'s needed, eliminating waste from expired and unused supplies.', descriptionUrl: 'www.google.com', entityType1: 'Private Company', lastInteractionDate: '07/15/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'From: lmurphy@cirruscapitals.com \nTo: dstreiler@accusitesurgical.com \nDarren, \n\nDo you have time next week to discuss a divestiture opportunity from Corporate Call Centre? \n\nThanks, \n\nRob \n\nRobert Lozano \nPartner, Cirrus Capital', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/10/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Bridge Business Consulting', entityTypeUrl:'www.google.com', descriptionType: 'Provider of data and analytics services intended to serve various industries. The company provides professional consulting services specialized in data and analytics with a focus on data strategy, data engineering, analytics, AI and data management.', descriptionUrl: 'www.google.com', entityType1: 'Private Company', lastInteractionDate: '08/11/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'From: lmurphy@cirruscapitals.com \nTo: tpaiva@bridgebuscon.com \nTiago, \n\nDo you have time next week to discuss a divestiture opportunity from TalkDesk? \n\nThanks, \n\nRob \n\nRobert Lozano \nPartner, Cirrus Capital', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/10/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Elite-Medical', entityTypeUrl:'www.google.com', descriptionType: 'Manufacturer of private-label medical devices intended to provide orthopedic instruments and implants to original equipment manufacturers. The company\'s manufacturing capabilities include multi-axis milling, turning, machining, metal finishing and specialty coatings, thereby enabling clients to plan, implement and optimize the manufacturing and delivery of medical devices.', descriptionUrl: 'www.google.com', entityType1: 'Private Company', lastInteractionDate: '10/20/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'From: lmurphy@cirruscapitals.com \nTo: gsharma@elitemedical.com \n\nHi Gaurav, \n\nHope all is well. \n\nIt has been awhile since we last connected. \n\nI was hoping to find time for a brief catch up call this week or next. \n\nInterested to hear how things have been on your end and latest with respect to m&a and strategy plans as we head into 2023. \n\nWe continue to maintain a vast array of active and interested buyers for any divestitures which you are currently or may consider and am interested if there is any update at this time. \n\nI look forward to catching up. \n\nBest, \nLauren', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/10/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'PayGroup (Human Capital Services)', entityTypeUrl:'www.google.com', descriptionType: 'PayGroup Ltd is a Software as a Service (SaaS) company that provides business process outsourcing and cloud-based human capital management solutions to multinational companies. It provides payroll outsourcing services. The group operates into three segments namely PayAsia, Astute and India. The company offers payroll consulting, implementation and process, compliance and compliance, lodgement, and human resource management services.', descriptionUrl: 'www.google.com', entityType1: 'Private Company', lastInteractionDate: '08/31/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'From: lmurphy@cirruscapitals.com \nTo: jeffrey.milton@paygroup.co.uk \n\nHi Jeffrey, \n\nHope all is well. \n\nIt has been awhile since we last connected. \n\nI was hoping to find time for a brief catch up call this week or next. \n\nInterested to hear how things have been on your end and latest with respect to m&a and strategy plans as we head into 2023. \n\nI look forward to catching up. \n\nBest, \nLauren', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/10/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Waterford Services', entityTypeUrl:'www.google.com', descriptionType: 'Provider of janitorial services catering to commercial, retail, residential, community, educational, and government facilities. The company provides facilities maintenance, superintendent services, cims, cims-gb and commercial cleaning.', descriptionUrl: 'www.google.com', entityType1: 'Private Company', lastInteractionDate: '03/10/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/10/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Inprova Group', entityTypeUrl:'www.google.com', descriptionType: 'Provider of professional procurement services intended to deliver major cost savings across a number of categories. The company\'s professional procurement services include outsourcing, strategy procurement, contract management and risk management and manages products and services through its purchasing and supply chain and processes, enabling social housing, independent healthcare organizations and education-related establishments to transform their procurement functions into one which is proactive, knowledgeable and aligned to the overall business strategy.', descriptionUrl: 'www.google.com', entityType1: 'Private Company', lastInteractionDate: '08/16/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/10/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'R Systems International (BOM: 532735)', entityTypeUrl:'www.google.com', descriptionType: 'R Systems International Ltd provides IT services and solutions. It is organized into two business segments, Information technology services and products and Business process outsourcing services. The company serves IT services and solutions to telecom and digital media, healthcare, manufacturing, government services and banking and finance industries. It earns income from five principal geographic territories, namely North America, Europe, South East Asian countries (SEAC), India and others, of which key revenue is derived from North America.', descriptionUrl: 'www.google.com', entityType1: 'Private Company', lastInteractionDate: '10/14/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/10/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Cloudity', entityTypeUrl:'www.google.com', descriptionType: 'Operator of an international digital company intended to help organizations mature digitally to enhance the experiences they provide to customers and employees. The company offers solutions and advisory services to help businesses increase their sales, improve customer services and automate repetitive processes through customer relationship management and customer experience platforms, thereby supporting global companies navigating breakthrough digital transformations that reinvent the experiences of customers and employees.', descriptionUrl: 'www.google.com', entityType1: 'Private Company', lastInteractionDate: '11/16/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/10/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'TAG Holdings (NAS: AGBA)', entityTypeUrl:'www.google.com', descriptionType: 'AGBA Group Holding Ltd formelry AGBA Acquisition Ltd is a blank check company.', descriptionUrl: 'www.google.com', entityType1: 'Private Company', lastInteractionDate: '07/11/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/10/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
                // {lognoteIcon: 'utility:new_direct_message',entityType: 'Ipsos Retail Performance', entityTypeUrl:'www.google.com', descriptionType: 'Provider of retail consulting services intended to focus on footfall, people counting and shopper behavior analysis. The company utilizes counting technologies such as infrared, thermal and stereo cameras as well as facial profiling, providing customers with analysis such as consumer trends and retail insights, enabling clients to improve their customer experience.', descriptionUrl: 'www.google.com', entityType1: 'Private Company', lastInteractionDate: '16/11/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/10/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
                // {lognoteIcon: 'utility:new_direct_message',entityType: 'MomentumHR', entityTypeUrl:'www.google.com', descriptionType: 'Provider of HR services to all sizes of businesses throughout the United States. The company specializes in payroll administration, workers\' compensation, employee benefits, and human resource solutions, enabling clients to recruit, hire and manage a highly productive workforce.', descriptionUrl: 'www.google.com', entityType1: 'Private Company', lastInteractionDate: '07/09/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/10/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
                // {lognoteIcon: 'utility:new_direct_message',entityType: 'Where\'s The Food', entityTypeUrl:'www.google.com', descriptionType: 'Provider of end-to-end food tech service catering to restaurants. The company offers custom mobile apps, pickups, curbside and delivery, contactless dine-in,  digital marketing and print marketing library service.', descriptionUrl: 'www.google.com', entityType1: 'Private Company', lastInteractionDate: '19/10/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/10/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
                // {lognoteIcon: 'utility:new_direct_message',entityType: 'Pfizer (Sterile Injectable Manufacturing Facility in Western Australia)', entityTypeUrl:'www.google.com', descriptionType: 'Manufacturer of sterile injectables and oncology drug products based in Bentley, Australia.', descriptionUrl: 'www.google.com', entityType1: 'Private Company', lastInteractionDate: '15/07/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/10/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
                // {lognoteIcon: 'utility:new_direct_message',entityType: 'American Iron & Alloys', entityTypeUrl:'www.google.com', descriptionType: 'Provider of metal processing and finishing services intended to serve a variety of industries from fluid power to bearing manufacturing. The company specialises in iron and alloy processes and distributes continuous cast iron, bronze bar, tubing and other metal components, thereby serving customers high-quality, gray, ductile and austempered iron castings.', descriptionUrl: 'www.google.com', entityType1: 'Private Company', lastInteractionDate: '11/08/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/10/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
            ];

            this.data_Intermediatory = [
                {lognoteIcon: 'utility:new_direct_message',entityTypeUrl: 'www.google.com', entityType: 'One Equity Partners',  descriptionUrl:'www.google.com', descriptionType: 'Founded in 1869, The Goldman Sachs Group is a global investment banking, securities, and investment management firm headquartered in New York City, New York. The firm provides advisory services in areas such as mergers and acquisitions, divestitures, corporate defense activities, restructurings, spin-offs, and underwriting services such as public offerings, convertible and exchangeable securities, investment-grade debt, high-yield debt, sovereign, emerging market debt, municipal debt, bank loans, asset-backed securities, and real estate-related securities. Goldman Sachs offers services to corporations, financial institutions, governments, and high-net-worth individuals worldwide serving within healthcare, information technology, and communications. energy, and transportation sectors among others.', interactiondateType:'11/20/2022', interactionNotesUrl: 'www.google.com', interactionNotesType: 'Thank you for your continued interest in Project Odyssey.  I have attached a process letter outlining next steps and timing for submission of indications of interest.  Please feel free to reach out to us in advance if we can be at all helpful.', addedToThemeOnType:'10/11/2022',  lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityTypeUrl: 'www.google.com', entityType: 'SJ Partners',  descriptionUrl:'www.google.com', descriptionType: 'Founded in 1919, Robert W. Baird & Co is an investment bank headquartered in Milwaukee, Wisconsin. The firm offers a comprehensive range of advisory services for mergers and acquisitions, business valuations, and transition planning to growth-oriented lower and middle-market companies. Baird primarily caters to public and private companies in the greater Midwest and Southeast.', interactiondateType:'02/11/2022', interactionNotesUrl: 'www.google.com', interactionNotesType: 'Thank you for your continued interest in Project Scorpion. As a reminder, the due date for submission of your preliminary proposal is next Tuesday, November 7th. We are available and happy to answer any questions in advance of the bid date.', addedToThemeOnType:'11/02/2022',  lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityTypeUrl: 'www.google.com', entityType: 'Pritzker Private Capital',  descriptionUrl:'www.google.com', descriptionType: 'Established in 1935 William Blair & Company is a boutique investment banking firm based in Chicago, Illinois. The firm advisory services in the areas of mergers and acquisitions, corporate recapitalizations, fairness opinions, and leveraged buyout transactions. William Blair & Company caters to the consumer and retail. financial services, energy, healthcare, manufacturing, industrials, and technology sectors among others.', interactiondateType:'07/11/2022', interactionNotesUrl: 'www.google.com', interactionNotesType: 'Great to be in touch. \n\nGlad to hear how about the past connectivity and look forward to keeping that going. Yes, as Sash will attest we also know how to treat our Moelis friends well and some fun outings are in order. \n\nA meeting in person next week would be great. Happy to host you at office, or do lunch in Beverly Hills.', addedToThemeOnType:'10/11/2022',  lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityTypeUrl: 'www.google.com', entityType: 'Carlyle Group',  descriptionUrl:'www.google.com', descriptionType: 'Founded in 2010, Benchmark International is an investment bank situated in Tampa, Florida. The firm specializes in offering services in the areas of mergers and acquisitions, company sales, exit and growth strategies, and valuations. The firm caters to industries, including wholesale, manufacturing, technology, agriculture, automotive, healthcare, energy, retail, professional services, and financial services. The firm\'s global offices provide business owners in the middle market and lower middle market with services on business exits.', interactiondateType:'07/11/2022', interactionNotesUrl: 'www.google.com', interactionNotesType: 'Great to be in touch. \n\nGlad to hear how about the past connectivity and look forward to keeping that going. Yes, as Sash will attest we also know how to treat our Moelis friends well and some fun outings are in order. \n\nA meeting in person next week would be great. Happy to host you at office, or do lunch in Beverly Hills.', addedToThemeOnType:'10/11/2022',  lognote: 'Log Notes'},       
                {lognoteIcon: 'utility:new_direct_message',entityTypeUrl: 'www.google.com', entityType: 'Catalyst Partners',  descriptionUrl:'www.google.com', descriptionType: 'Established in 1935, Morgan Stanley is an investment bank headquartered in New York City, New York. The service areas of the firm include investment banking, prime brokerage, research, institutional consulting, and private wealth management. Morgan Stanley also serves a diversified group of corporations, governments, financial institutions, and individuals. Morgan Stanley caters to energy, financial services, healthcare, information technology, consumer products and services, business products and services, manufacturing, cybersecurity, and life sciences sectors.', interactiondateType:'11/22/2022', interactionNotesUrl: 'www.google.com', interactionNotesType: 'Call with BPO Team \nZach helped facilitate introduction \nCall with Dayan, Mayur and Micahel Poelman \nGave them update and background on our latest and what we have been spending time around in BPO space. \n\They knew John Gilbreath from Tenaska and know he is helping us as well \nGoing to stay in regular touch and try to get together in NY soon.', addedToThemeOnType:'10/11/2022',  lognote: 'Log Notes'}      
            ];

            this.data_Intermediatorymain = [
                {lognoteIcon: 'utility:new_direct_message',entityTypeUrl: 'www.google.com', entityType: 'One Equity Partners',  descriptionUrl:'www.google.com', descriptionType: 'Founded in 1869, The Goldman Sachs Group is a global investment banking, securities, and investment management firm headquartered in New York City, New York. The firm provides advisory services in areas such as mergers and acquisitions, divestitures, corporate defense activities, restructurings, spin-offs, and underwriting services such as public offerings, convertible and exchangeable securities, investment-grade debt, high-yield debt, sovereign, emerging market debt, municipal debt, bank loans, asset-backed securities, and real estate-related securities. Goldman Sachs offers services to corporations, financial institutions, governments, and high-net-worth individuals worldwide serving within healthcare, information technology, and communications. energy, and transportation sectors among others.', interactiondateType:'11/20/2022', interactionNotesUrl: 'www.google.com', interactionNotesType: 'Thank you for your continued interest in Project Odyssey.  I have attached a process letter outlining next steps and timing for submission of indications of interest.  Please feel free to reach out to us in advance if we can be at all helpful.', addedToThemeOnType:'10/11/2022',  lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityTypeUrl: 'www.google.com', entityType: 'SJ Partners',  descriptionUrl:'www.google.com', descriptionType: 'Founded in 1919, Robert W. Baird & Co is an investment bank headquartered in Milwaukee, Wisconsin. The firm offers a comprehensive range of advisory services for mergers and acquisitions, business valuations, and transition planning to growth-oriented lower and middle-market companies. Baird primarily caters to public and private companies in the greater Midwest and Southeast.', interactiondateType:'02/11/2022', interactionNotesUrl: 'www.google.com', interactionNotesType: 'Thank you for your continued interest in Project Scorpion. As a reminder, the due date for submission of your preliminary proposal is next Tuesday, November 7th. We are available and happy to answer any questions in advance of the bid date.', addedToThemeOnType:'11/02/2022',  lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityTypeUrl: 'www.google.com', entityType: 'Pritzker Private Capital',  descriptionUrl:'www.google.com', descriptionType: 'Established in 1935 William Blair & Company is a boutique investment banking firm based in Chicago, Illinois. The firm advisory services in the areas of mergers and acquisitions, corporate recapitalizations, fairness opinions, and leveraged buyout transactions. William Blair & Company caters to the consumer and retail. financial services, energy, healthcare, manufacturing, industrials, and technology sectors among others.', interactiondateType:'07/11/2022', interactionNotesUrl: 'www.google.com', interactionNotesType: 'Great to be in touch. \n\nGlad to hear how about the past connectivity and look forward to keeping that going. Yes, as Sash will attest we also know how to treat our Moelis friends well and some fun outings are in order. \n\nA meeting in person next week would be great. Happy to host you at office, or do lunch in Beverly Hills.', addedToThemeOnType:'10/11/2022',  lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityTypeUrl: 'www.google.com', entityType: 'Carlyle Group',  descriptionUrl:'www.google.com', descriptionType: 'Founded in 2010, Benchmark International is an investment bank situated in Tampa, Florida. The firm specializes in offering services in the areas of mergers and acquisitions, company sales, exit and growth strategies, and valuations. The firm caters to industries, including wholesale, manufacturing, technology, agriculture, automotive, healthcare, energy, retail, professional services, and financial services. The firm\'s global offices provide business owners in the middle market and lower middle market with services on business exits.', interactiondateType:'07/11/2022', interactionNotesUrl: 'www.google.com', interactionNotesType: 'Great to be in touch. \n\nGlad to hear how about the past connectivity and look forward to keeping that going. Yes, as Sash will attest we also know how to treat our Moelis friends well and some fun outings are in order. \n\nA meeting in person next week would be great. Happy to host you at office, or do lunch in Beverly Hills.', addedToThemeOnType:'10/11/2022',  lognote: 'Log Notes'},       
                {lognoteIcon: 'utility:new_direct_message',entityTypeUrl: 'www.google.com', entityType: 'Catalyst Partners',  descriptionUrl:'www.google.com', descriptionType: 'Established in 1935, Morgan Stanley is an investment bank headquartered in New York City, New York. The service areas of the firm include investment banking, prime brokerage, research, institutional consulting, and private wealth management. Morgan Stanley also serves a diversified group of corporations, governments, financial institutions, and individuals. Morgan Stanley caters to energy, financial services, healthcare, information technology, consumer products and services, business products and services, manufacturing, cybersecurity, and life sciences sectors.', interactiondateType:'11/22/2022', interactionNotesUrl: 'www.google.com', interactionNotesType: 'Call with BPO Team \nZach helped facilitate introduction \nCall with Dayan, Mayur and Micahel Poelman \nGave them update and background on our latest and what we have been spending time around in BPO space. \n\They knew John Gilbreath from Tenaska and know he is helping us as well \nGoing to stay in regular touch and try to get together in NY soon.', addedToThemeOnType:'10/11/2022',  lognote: 'Log Notes'},      
                {lognoteIcon: 'utility:new_direct_message',entityTypeUrl: 'www.google.com', entityType: 'Platinum Equity',  descriptionUrl:'www.google.com', descriptionType: 'Established in 1987, Generational Group is an investment banking firm based in Dallas, Texas. The firm services mergers, acquisitions, and strategic growth advisory and assists clients with exit planning education, business valuation, value enhancement strategies, and wealth management. The firm caters to clients in the automotive, consumer products, healthcare, technology, energy, business services, manufacturing, transportation, and retail industries. Generational Group is further subdivided into generational equity, generational capital markets, generational consulting group, generational wealth advisors, and generational deal force.', interactiondateType:'11/20/2022', interactionNotesUrl: 'www.google.com', interactionNotesType: '', addedToThemeOnType:'10/11/2022',  lognote: 'Log Notes'},     
                {lognoteIcon: 'utility:new_direct_message',entityTypeUrl: 'www.google.com', entityType: 'Investcorp',  descriptionUrl:'www.google.com', descriptionType: 'Established in 1962, Raymond James Financial is an investment bank, headquartered in Saint Petersburg, Florida The firm provides financial services to individuals, corporations, and municipalities. The firm engages in providing both investment banking and wealth management advisory. Raymond James advises in areas such as mergers and acquisitions, European advisory, public offerings, activism response, contested situations, debt origination, and restructuring. The firm caters to an array of industry sectors that include consumer and retail, energy, financial services, health care, industrials, real estate, security, defense, government services, technology and services, transport, and infrastructure sectors.', interactiondateType:'11/15/2022', interactionNotesUrl: 'www.google.com', interactionNotesType: '', addedToThemeOnType:'10/11/2022',  lognote: 'Log Notes'},     
                {lognoteIcon: 'utility:new_direct_message',entityTypeUrl: 'www.google.com', entityType: 'Mozaic Partners',  descriptionUrl:'www.google.com', descriptionType: 'Established in 1971, Bank of America Merrill Lynch is an American multinational investment banking division under the auspices of Bank of America, situated in New York City, New York. The firm provides advisory expertise integrated with support services for corporate banking, treasury, and debt and equity underwriting across all major industries. Additionally, Bank of America Merrill Lynch offers sales and trading services, including research, and institutional clients across fixed-income, credit, currency, commodity, and equity businesses.', interactiondateType:'11/15/2022', interactionNotesUrl: 'www.google.com', interactionNotesType: '', addedToThemeOnType:'10/11/2022',  lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityTypeUrl: 'www.google.com', entityType: 'Monterro Services AB',  descriptionUrl:'www.google.com', descriptionType: 'Established in 1950, Canaccord Genuity is an independent investment bank headquartered in Toronto, Canada. The firm offers services in the areas of research, strategy, sales, trade, and identifying investment opportunities. The firm advises clients on debt, restructuring, capital markets, mergers and acquisitions, and financing transactions. Canaccord Genuity caters to the blockchain, cannabis, gaming, retail, internet of things, cryptocurrency, metal and mining, and technology industries.', interactiondateType:'08/11/2022', interactionNotesUrl: 'www.google.com', interactionNotesType: '', addedToThemeOnType:'10/11/2022',  lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityTypeUrl: 'www.google.com', entityType: 'Brightwood Capital',  descriptionUrl:'www.google.com', descriptionType: 'Established in 1856, Credit Suisse Group is a global financial services firm based in Zurich, Switzerland. The firm operates as an integrated bank through two global divisions, private banking and wealth management, and investment banking. Credit Suisse\'s client base includes ultra-high-net-worth individuals, large and mid-sized companies, entrepreneurs, institutions, hedge funds, and affluent clients in Switzerland and around the world. The investment banking division of the firm provides a broad range of financial products and services, in areas such as equity and debt underwriting, common and convertible stock issues, acquisition financing, mergers and acquisitions, corporate sales, restructurings, divestitures, and takeover defense strategies. Credit Suisse caters to industries including, materials and resources, information technology, education, healthcare, energy, retail, commercial services, and financial services.', interactiondateType:'06/11/2022', interactionNotesUrl: 'www.google.com', interactionNotesType: '', addedToThemeOnType:'10/11/2022',  lognote: 'Log Notes'},
                
            ];

            this.data_contact = [
                {lognoteIcon: 'utility:new_direct_message',entityType: 'D. Lynn Godfrey', entityTypeUrl: 'www.google.com', firmNameType: 'Accusite Surgical', firmNameUrl: 'www.google.com',  descriptionType: 'Founder, Chief Finanacial Officer, Secreary, Chief Executive Officer & Chairman', lastInteractionDateType: '05/11/2022', lastInteractionDateUrl: 'www.google.com', InteractionNoteType: 'From: lmurphy@cirruscapitals.com \nTo: dstreiler@accusitesurgical.com \nDarren, \n\nDo you have time next week to discuss a divestiture opportunity from Corporate Call Centre? \n\nThanks, \n\nRob \n\nRobert Lozano \nPartner, Cirrus Capital', InteractionNoteUrl: 'www.google.com', addedThemeOnType: '10/11/2022', addedThemeOnUrl: 'www.google.com',  lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Bryan Dowdy', entityTypeUrl: 'www.google.com', firmNameType: 'Elite-Medical', firmNameUrl: 'www.google.com',  descriptionType: 'Founder and President', lastInteractionDateType: '08/11/2022', lastInteractionDateUrl: 'www.google.com', InteractionNoteType: 'From: lmurphy@cirruscapitals.com \nTo: gsharma@elitemedical.com \n\nHi Gaurav, \n\nHope all is well. \n\nIt has been awhile since we last connected. \n\nI was hoping to find time for a brief catch up call this week or next. \n\nInterested to hear how things have been on your end and latest with respect to m&a and strategy plans as we head into 2023. \n\nWe continue to maintain a vast array of active and interested buyers for any divestitures which you are currently or may consider and am interested if there is any update at this time. \n\nI look forward to catching up. \n\nBest, \nLauren ', InteractionNoteUrl: 'www.google.com', addedThemeOnType: '10/11/2022', addedThemeOnUrl: 'www.google.com',  lognote: 'Log Notes',},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Elise Nguyen', entityTypeUrl: 'www.google.com', firmNameType: 'PayGroup (Human Capital Services)', firmNameUrl: 'www.google.com',  descriptionType: 'Chief Financial Officer', lastInteractionDateType: '06/11/2022', lastInteractionDateUrl: 'www.google.com', InteractionNoteType: 'From: lmurphy@cirruscapitals.com \nTo: gsharma@elitemedical.com \n\nHi Gaurav, \n\nHope all is well. \n\nIt has been awhile since we last connected. \n\nI was hoping to find time for a brief catch up call this week or next. \n\nInterested to hear how things have been on your end and latest with respect to m&a and strategy plans as we head into 2023. \n\nWe continue to maintain a vast array of active and interested buyers for any divestitures which you are currently or may consider and am interested if there is any update at this time. \n\nI look forward to catching up. \n\nBest, \n\nLauren', InteractionNoteUrl: 'www.google.com', addedThemeOnType: '10/11/2022', addedThemeOnUrl: 'www.google.com',  lognote: 'Log Notes',},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Alex Parker', entityTypeUrl: 'www.google.com', firmNameType: 'Sequential Technology International', firmNameUrl: 'www.google.com',  descriptionType: 'Chief Financial Officer', lastInteractionDateType: '11/15/2022', lastInteractionDateUrl: 'www.google.com', InteractionNoteType: 'From: rlozano@cirruscapitals.com \nTo: dcollinger@ssi.com \nCc: lmurphy@cirruscapitals.com ; tpaiva@tlk.com \n\nHi Del Collinger, \n\nVery happy to catch on these topics. Are you free on Monday? My schedule is \nrelatively flexible that day - please suggest a time that works for you. \n\nThank you, \nDel \n\nRobert Lozano \nPartner, Cirrus Capital', InteractionNoteUrl: 'www.google.com', addedThemeOnType: '10/11/2022', addedThemeOnUrl: 'www.google.com',  lognote: 'Log Notes',},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Lisa  Lippe', entityTypeUrl: 'www.google.com', firmNameType: 'William Blair & Company', firmNameUrl: 'www.google.com',  descriptionType: 'Mr. Brent Gledhill serves as President & Chief Executive Officer at William Blair & Company. Previously, he was the head of European and Asian Banking at the firm from 2001 to 2009. He has led a successful growth and reputation surge in the international marketplace and has been instrumental in positioning William Blair & Company as a well-respected global firm. Prior to joining William Blair & Company in 1997, he held various positions with PriceWaterhouseCoopers, Andersen Consulting, and the United States Congress where he worked with Congressman Michael Oxley. He is a Certified Public Accountant and a graduate of Miami University (B.S.) and Harvard University (M.B.A.).', lastInteractionDateType: '11/15/2022', lastInteractionDateUrl: 'www.google.com', InteractionNoteType: 'Great to be in touch. \n\nGlad to hear how about the past connectivity and look forward to keeping that going. Yes, as Sash will attest we also know how to treat our Moelis friends well and some fun outings are in order. \n\nA meeting in person next week would be great. Happy to host you at office, or do lunch in Beverly Hills.', InteractionNoteUrl: 'www.google.com', addedThemeOnType: '10/11/2022', addedThemeOnUrl: 'www.google.com',  lognote: 'Log Notes',},
                
            ];

            this.contactDataMain = [
                {lognoteIcon: 'utility:new_direct_message',entityType: 'D. Lynn Godfrey', entityTypeUrl: 'www.google.com', firmNameType: 'Accusite Surgical', firmNameUrl: 'www.google.com',  descriptionType: 'Founder, Chief Finanacial Officer, Secreary, Chief Executive Officer & Chairman', lastInteractionDateType: '05/11/2022', lastInteractionDateUrl: 'www.google.com', InteractionNoteType: 'From: lmurphy@cirruscapitals.com \nTo: dstreiler@accusitesurgical.com \nDarren, \n\nDo you have time next week to discuss a divestiture opportunity from Corporate Call Centre? \n\nThanks, \n\nRob \n\nRobert Lozano \nPartner, Cirrus Capital', InteractionNoteUrl: 'www.google.com', addedThemeOnType: '10/11/2022', addedThemeOnUrl: 'www.google.com',  lognote: 'Log Notes'},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Bryan Dowdy', entityTypeUrl: 'www.google.com', firmNameType: 'Elite-Medical', firmNameUrl: 'www.google.com',  descriptionType: 'Founder and President', lastInteractionDateType: '08/11/2020', lastInteractionDateUrl: 'www.google.com', InteractionNoteType: 'From: lmurphy@cirruscapitals.com \nTo: gsharma@elitemedical.com \n\nHi Gaurav, \n\nHope all is well. \n\nIt has been awhile since we last connected. \n\nI was hoping to find time for a brief catch up call this week or next. \n\nInterested to hear how things have been on your end and latest with respect to m&a and strategy plans as we head into 2023. \n\nWe continue to maintain a vast array of active and interested buyers for any divestitures which you are currently or may consider and am interested if there is any update at this time. \n\nI look forward to catching up. \n\nBest, \nLauren ', InteractionNoteUrl: 'www.google.com', addedThemeOnType: '10/11/2022', addedThemeOnUrl: 'www.google.com',  lognote: 'Log Notes',},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Elise Nguyen', entityTypeUrl: 'www.google.com', firmNameType: 'PayGroup (Human Capital Services)', firmNameUrl: 'www.google.com',  descriptionType: 'Chief Financial Officer', lastInteractionDateType: '06/11/2022', lastInteractionDateUrl: 'www.google.com', InteractionNoteType: 'From: lmurphy@cirruscapitals.com \nTo: gsharma@elitemedical.com \n\nHi Gaurav, \n\nHope all is well. \n\nIt has been awhile since we last connected. \n\nI was hoping to find time for a brief catch up call this week or next. \n\nInterested to hear how things have been on your end and latest with respect to m&a and strategy plans as we head into 2023. \n\nWe continue to maintain a vast array of active and interested buyers for any divestitures which you are currently or may consider and am interested if there is any update at this time. \n\nI look forward to catching up. \n\nBest, \n\nLauren', InteractionNoteUrl: 'www.google.com', addedThemeOnType: '10/11/2022', addedThemeOnUrl: 'www.google.com',  lognote: 'Log Notes',},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Alex Parker', entityTypeUrl: 'www.google.com', firmNameType: 'Sequential Technology International', firmNameUrl: 'www.google.com',  descriptionType: 'Chief Financial Officer', lastInteractionDateType: '11/15/2022', lastInteractionDateUrl: 'www.google.com', InteractionNoteType: 'From: rlozano@cirruscapitals.com \nTo: dcollinger@ssi.com \nCc: lmurphy@cirruscapitals.com ; tpaiva@tlk.com \n\nHi Del Collinger, \n\nVery happy to catch on these topics. Are you free on Monday? My schedule is \nrelatively flexible that day - please suggest a time that works for you. \n\nThank you, \nDel \n\nRobert Lozano \nPartner, Cirrus Capital', InteractionNoteUrl: 'www.google.com', addedThemeOnType: '10/11/2022', addedThemeOnUrl: 'www.google.com',  lognote: 'Log Notes',},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Lisa  Lippe', entityTypeUrl: 'www.google.com', firmNameType: 'William Blair & Company', firmNameUrl: 'www.google.com',  descriptionType: 'Mr. Brent Gledhill serves as President & Chief Executive Officer at William Blair & Company. Previously, he was the head of European and Asian Banking at the firm from 2001 to 2009. He has led a successful growth and reputation surge in the international marketplace and has been instrumental in positioning William Blair & Company as a well-respected global firm. Prior to joining William Blair & Company in 1997, he held various positions with PriceWaterhouseCoopers, Andersen Consulting, and the United States Congress where he worked with Congressman Michael Oxley. He is a Certified Public Accountant and a graduate of Miami University (B.S.) and Harvard University (M.B.A.).', lastInteractionDateType: '11/15/2020', lastInteractionDateUrl: 'www.google.com', InteractionNoteType: 'Great to be in touch. \n\nGlad to hear how about the past connectivity and look forward to keeping that going. Yes, as Sash will attest we also know how to treat our Moelis friends well and some fun outings are in order. \n\nA meeting in person next week would be great. Happy to host you at office, or do lunch in Beverly Hills.', InteractionNoteUrl: 'www.google.com', addedThemeOnType: '10/11/2022', addedThemeOnUrl: 'www.google.com',  lognote: 'Log Notes',},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Michael  Rimland', entityTypeUrl: 'www.google.com', firmNameType: 'Benchmark International', firmNameUrl: 'www.google.com',  descriptionType: 'Ms. Brittney Zoeller serves as Director, Marketing at Benchmark International.', lastInteractionDateType: '02/11/2022', lastInteractionDateUrl: 'www.google.com', InteractionNoteType: 'Hope you have been well. \nI wanted to reach back out as I realized we have not had a chance to connect in quite some time. \n\nWas hoping to find time for a quick call this week or next. \n\nInterested to hear how things have been going on your end and latest with respect to m&a activity. \n\nI also want to give you the update on our latest activity and fund raise. \n\nLook forward to connecting.', InteractionNoteUrl: 'www.google.com', addedThemeOnType: '10/11/2022', addedThemeOnUrl: 'www.google.com',  lognote: 'Log Notes',},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Brittney  Zoeller', entityTypeUrl: 'www.google.com', firmNameType: 'Robert W. Baird & Co', firmNameUrl: 'www.google.com',  descriptionType: 'Mr. S. Andrew McKay serves as Managing Director at Baird Business Owner Solutions. Mr. S. Andrew McKay served as Senior Managing Director and Head, Business Owner Solutions at Hilliard Lyons. He also served as CEO of bCatalyst. Mr. McKay led client engagements for the firm and he has over 30 years of experience in executing middle-market M&A, investment, financial, valuation, and other business transactions. Mr. McKay is a member of the Kentucky and Georgia bars and the Kentucky Society of CPAs. He is Accredited in Business Valuation by the American Institute of Certified Public Accountants.', lastInteractionDateType: '11/22/2020', lastInteractionDateUrl: 'www.google.com', InteractionNoteType: 'Thank you for your continued interest in Project Scorpion. As a reminder, the due date for submission of your preliminary proposal is next Tuesday, November 7th. We are available and happy to answer any questions in advance of the bid date.', InteractionNoteUrl: 'www.google.com', addedThemeOnType: '10/11/2022', addedThemeOnUrl: 'www.google.com',  lognote: 'Log Notes',},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Peter Walter', entityTypeUrl: 'www.google.com', firmNameType: 'L.E.K Consulting', firmNameUrl: 'www.google.com',  descriptionType: 'Mr. Peter Walter serves as Managing Director & Partner at L.E.K. Consulting. Peter has more than 25 years of global consulting experience, with a focus on growth strategy development M&A and performance improvement for both corporate and investor clients. He leads L.E.K.\'s Agribusiness practice in the Americas and the Environmental Services practice, and he works across selected industrial markets, such as specialty chemicals, packaging and industrial/business services. Peter formerly led the firm\'s Southeast Asia practice for seven years and lived overseas in Asia for more than 12 years. Prior to joining L.E.K., Peter worked with A.T. Kearney for 10 years in North America and Southeast Asia. He earned a B.S. degree in Zoology from Duke University and an MBA (summa cum laude) from the Kellogg Graduate School of Business at Northwestern University. Peter is fluent in Spanish and Thai, is conversant in Bahasa Indonesia, and has basic knowledge of Khmer and Portuguese.', lastInteractionDateType: '11/20/2020', lastInteractionDateUrl: 'www.google.com', InteractionNoteType: '', InteractionNoteUrl: 'www.google.com', addedThemeOnType: '10/11/2022', addedThemeOnUrl: 'www.google.com',  lognote: 'Log Notes',},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'S. Andrew  McKay', entityTypeUrl: 'www.google.com', firmNameType: 'Generational Group', firmNameUrl: 'www.google.com',  descriptionType: 'Group. She serves as Director, of Mergers & Acquisitions Marketing at Generational Group and Generational Capital Markets. Ms. Lippe graduated with a Bachelor of Science from Texas Women\'s University. She has also earned professional certifications in human resources, marketing automation, and customer relationship management.', lastInteractionDateType: '07/11/2020', lastInteractionDateUrl: 'www.google.com', InteractionNoteType: '', InteractionNoteUrl: 'www.google.com', addedThemeOnType: '10/11/2022', addedThemeOnUrl: 'www.google.com',  lognote: 'Log Notes',},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Brent W. Gledhill', entityTypeUrl: 'www.google.com', firmNameType: 'Morgan Stanley', firmNameUrl: 'www.google.com',  descriptionType: 'Mr. Mike Wilson serves as Chief United States Equity Strategist, Chief Investment Officer, and Chairman of the Global Investment Committee at Morgan Stanley. He offers a unique perspective on markets to both institutional and wealth management clients, leveraging best-in-class research. He began his career with the firm in 1989 as an investment banker. Between 1995 and 2012, Mike held various positions within Morgan Stanley\'s Institutional Equity Division, including the Head of Content Distribution for North American Equities. Mr. Mike holds a Bachelor of Business Administration from the University of Michigan and a Master of Business Administration from the Kellogg Graduate School of Management at Northwestern University.', lastInteractionDateType: '11/17/2020', lastInteractionDateUrl: 'www.google.com', InteractionNoteType: '', InteractionNoteUrl: 'www.google.com', addedThemeOnType: '10/11/2022', addedThemeOnUrl: 'www.google.com',  lognote: 'Log Notes',},
                
            ];

            this.data_deal = [
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Project Photon', entityTypeUrl: 'https://navatargroup-ff.lightning.force.com/lightning/r/navmnaI__Deal__c/a0C8a00000wTe50EAC/view', firmNameUrl: 'www.google.com', firmNameType:'TLK Group', entityfirmNameUrlTypeUrl: 'www.google.com', stage: 'Closed', description: 'Sale of TLK Group (CX focused company) to Financial Sponsor.',lognote: 'Log Notes',interactiondateType:'11/10/2022'},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Project Screens', entityTypeUrl: 'https://navatargroup-ff.lightning.force.com/lightning/r/navmnaI__Deal__c/a0C8a00000wTe50EAC/view', firmNameUrl: 'www.google.com', firmNameType:'TalkDesk', entityfirmNameUrlTypeUrl: 'www.google.com', stage: 'In Process', description: 'TalkDesk wants to explore a sale since the owners want to cash out. The CX space is quite hot right now and the owners are looking to close a deal by mid-year',lognote: 'Log Notes',interactiondateType:'11/10/2022'},
                
            ];

            this.dealDataMain = [
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Project Photon', entityTypeUrl: 'https://navatargroup-ff.lightning.force.com/lightning/r/navmnaI__Deal__c/a0C8a00000wTe50EAC/view', firmNameUrl: 'www.google.com', firmNameType:'TLK Group', entityfirmNameUrlTypeUrl: 'www.google.com', stage: 'Closed', description: 'Sale of TLK Group (CX focused company) to Financial Sponsor.',lognote: 'Log Notes',interactiondateType:'11/10/2022'},
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Project Screens', entityTypeUrl: 'https://navatargroup-ff.lightning.force.com/lightning/r/navmnaI__Deal__c/a0C8a00000wTe50EAC/view', firmNameUrl: 'www.google.com', firmNameType:'TalkDesk', entityfirmNameUrlTypeUrl: 'www.google.com', stage: 'In Process', description: 'TalkDesk wants to explore a sale since the owners want to cash out. The CX space is quite hot right now and the owners are looking to close a deal by mid-year',lognote: 'Log Notes',interactiondateType:'11/10/2022'},
                
            ];

            this.data_Capital = [
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Project Laguna', entityTypeUrl: 'www.google.com', firmNameUrl: 'www.google.com', firmNameType:'Remote Coworker', entityfirmNameUrlTypeUrl: 'www.google.com', stage: 'Closed', description: 'Advisory services for strategic acquisitions.',lognote: 'Log Notes',interactiondateType:'11/10/2022'},
             ];

            this.CapitalDataMain = [
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Project Laguna', entityTypeUrl: 'www.google.com', firmNameUrl: 'www.google.com', firmNameType:'Remote Coworker', entityfirmNameUrlTypeUrl: 'www.google.com', stage: 'Closed', description: 'Advisory services for strategic acquisitions.',lognote: 'Log Notes',interactiondateType:'11/10/2022'},
                
            ];

            this.data_Advisory = [
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Project Rhythm', entityTypeUrl: 'www.google.com', firmNameUrl: 'www.google.com', firmNameType:'Peak Support', entityfirmNameUrlTypeUrl: 'www.google.com', stage: 'Closed', description: 'Peak Support looking to expand globally.',lognote: 'Log Notes',interactiondateType:'11/10/2022'},
                
            ];

            this.AdvisoryDataMain = [
                {lognoteIcon: 'utility:new_direct_message',entityType: 'Project Rhythm', entityTypeUrl: 'www.google.com', firmNameUrl: 'www.google.com', firmNameType:'Peak Support', entityfirmNameUrlTypeUrl: 'www.google.com', stage: 'Closed', description: 'Peak Support looking to expand globally.',lognote: 'Log Notes',interactiondateType:'11/10/2022'},
                
            ];

            this.data_Clips = [
                {lognoteIcon: 'utility:new_direct_message',entityType: 'ESG - Energy Q&A', entityTypeUrl: 'www.google.com',  description: 'List of open questions that we need help on',lognote: 'Log Notes',interactiondateType:'11/10/2022'},
                
            ];

        }

    


       
       

    } 

    data_Capital=[];
    CapitalDataMain=[];
    data_Advisory=[]; 
    AdvisoryDataMain=[];
    data_Clips=[];
    

    companyColumns= [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Description', fieldName: 'descriptionType', type: 'text',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'descriptionType',},variant:'base' , tooltip: {fieldName: 'descriptionType'}}},
        // { label: 'Entity Type', fieldName: 'entityTypeUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'entityType1',},variant:'base' , tooltip: {fieldName: 'entityType1'}}},
        { label: 'Last Interaction Date', fieldName: 'lastInteractionDateUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'lastInteractionDate',},variant:'base' ,name:'lastInteractionDate', tooltip: {fieldName: 'lastInteractionDate'}}},
        { label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}}, 
        { label: 'Added To Theme On', fieldName: 'addedToThemeOnUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addedToThemeOn',},variant:'base' , tooltip: {fieldName: 'addedToThemeOn'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},              
    ];

      

    

    columns_Intermediatory = [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},

        { label: 'Description', fieldName: 'descriptionType', type: 'text',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'descriptionType',},variant:'base' , tooltip: {fieldName: 'descriptionType'}}},

        // { label: 'Entity Type', fieldName: 'entityTypeUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'entityTypeType',},variant:'base' , tooltip: {fieldName: 'entityTypeType'}}},
        
        { label: 'Last Interaction Date', fieldName: 'interactiondateTypeUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' ,name:'interactiondateType', tooltip: {fieldName: 'interactiondateType'}}},

        { label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}}, 

        { label: 'Added To Theme On', fieldName: 'addedToThemeOnUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addedToThemeOnType',},variant:'base' , tooltip: {fieldName: 'addedToThemeOnType'}}},

        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},              
    ];

    
    data_filesMain = [
        {lognoteIcon: 'utility:new_direct_message',entityType: 'BPO Industry Report',entityTypeUrl: this.Capstone_Partners_BPO_url,lognote: 'Log Notes',interactiondateType:'11/10/2022', addedToThemeOnUrl:'www.google.com'},

    ];

    data_files = [
        {lognoteIcon: 'utility:new_direct_message',entityType: 'BPO Industry Report',entityTypeUrl: this.Capstone_Partners_BPO_url,lognote: 'Log Notes',interactiondateType:'11/10/2022', addedToThemeOnUrl:'www.google.com'},
    ];

    column_files = [
        // { label: 'Name', fieldName: 'entityTypeUrl',hideDefaultActions: true, fixedWidth: 500, type: 'url', cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, name: 'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},
        
        { label: 'Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},

        //{ label: 'Brief Summary', fieldName: 'description',hideDefaultActions: true,  fieldName: 'description',hideDefaultActions: true,type: 'button', typeAttributes: { label: { fieldName: 'description' }, target: '_blank',variant: 'base',tooltip: { fieldName: 'description' }, title: { fieldName: 'description' }},cellAttributes:{ class: 'text-black detail-text'}},        
        { label: 'Added To Theme On', fieldName: 'addedToThemeOnUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' , tooltip: {fieldName: 'interactiondateType'}}},

        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},              
    
    ];
    

    columns_contact = [
        { label: 'Contact Name', hideDefaultActions: true,fieldName: 'entityTypeUrl', type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},

        { label: 'Firm Name', fieldName: 'firmNameUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},

        { label: 'Description', fieldName: 'descriptionType', type: 'text',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'descriptionType',},variant:'base' , tooltip: {fieldName: 'descriptionType'}}},

        { label: 'Last Interaction Date', fieldName: 'lastInteractionDateUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'lastInteractionDateType',},variant:'base' ,name:'lastInteractionDateType', tooltip: {fieldName: 'lastInteractionDateType'}}},

        { label: 'Interaction  Notes', fieldName: 'InteractionNoteUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'InteractionNoteType',},variant:'base' ,name:'InteractionNoteType', tooltip: {fieldName: 'InteractionNoteType'}}},

        { label: 'Added To Theme On', fieldName: 'addedThemeOnUrl', type: 'url',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addedThemeOnType',},variant:'base' , tooltip: {fieldName: 'F'}}},
         
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},                
    ];

    

    columns_deal = [
        { label: 'Deal Name', fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_parent', tooltip: {fieldName: 'entityType'}}},

        { label: 'Client', fieldName: 'firmNameUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},

        { label: 'Stage', fieldName: 'stage',hideDefaultActions: true, type: 'text',sortable: false,},

        { label: 'Deal Description', fieldName: 'description', type: 'text',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'description',},variant:'base' , tooltip: {fieldName: 'description'}}},
        // { label: 'Comments', fieldName: 'description',hideDefaultActions: true, type: 'text'}, 

        // { label: 'Date Received', fieldName: 'interactiondateURL', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' ,tooltip: {fieldName: 'interactiondateType'}}},

        { label: 'Added To Theme On', fieldName: 'interactiondateURL', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' , tooltip: {fieldName: 'interactiondateType'}}},
        

        { label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}}    
    ];

    columns_Capital  = [
        { label: 'Deal Name', fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_parent', tooltip: {fieldName: 'entityType'}}},

        { label: 'Client', fieldName: 'firmNameUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},

        { label: 'Stage', fieldName: 'stage',hideDefaultActions: true, type: 'text',sortable: false,},

        { label: 'Deal Description', fieldName: 'description', type: 'text',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'description',},variant:'base' , tooltip: {fieldName: 'description'}}},
        // { label: 'Comments', fieldName: 'description',hideDefaultActions: true, type: 'text'}, 

        // { label: 'Date Received', fieldName: 'interactiondateURL', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' ,tooltip: {fieldName: 'interactiondateType'}}},

        { label: 'Added To Theme On', fieldName: 'interactiondateURL', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' , tooltip: {fieldName: 'interactiondateType'}}},
        

        { label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}}    
    ];

    columns_Advisory  = [
        { label: 'Deal Name', fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_parent', tooltip: {fieldName: 'entityType'}}},

        { label: 'Client', fieldName: 'firmNameUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},

        { label: 'Stage', fieldName: 'stage',hideDefaultActions: true, type: 'text',sortable: false,},

        { label: 'Deal Description', fieldName: 'description', type: 'text',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'description',},variant:'base' , tooltip: {fieldName: 'description'}}},
        // { label: 'Comments', fieldName: 'description',hideDefaultActions: true, type: 'text'}, 

        // { label: 'Date Received', fieldName: 'interactiondateURL', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' ,tooltip: {fieldName: 'interactiondateType'}}},

        { label: 'Added To Theme On', fieldName: 'interactiondateURL', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' , tooltip: {fieldName: 'interactiondateType'}}},
        

        { label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}}    
    ];

    columns_Clips  = [
        // { label: 'Clip Name', fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_parent', tooltip: {fieldName: 'entityType'}}},

        { label: 'Clip Name', fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'button',initialWidth:300, cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, variant: 'base', name: 'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},
        
        { label: 'Summary', fieldName: 'description', type: 'text',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'description',},variant:'base' , tooltip: {fieldName: 'description'}}},
      
        // { label: 'Added To Theme On', fieldName: 'interactiondateURL', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' , tooltip: {fieldName: 'interactiondateType'}}},
        

        // { label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}}    
    ];
    

   

    

    

   

    



    expand = true;
    showmoreless(){
        let popModal = this.template.querySelector('.desc_li_theme');
        if(popModal.classList.contains('description_li')){
            popModal.classList.remove("description_li")
            this.expand = true;
            console.log("con1")
        }else{
            popModal.classList.add("description_li")
            this.expand = false;
            console.log("con2")
        }
    }  

    valuesorting = 'Last Interaction Date';
    get optionsforsorting() {
        return [
            { label: 'Last Interaction Date', value: 'Last Interaction Date' },
            { label: 'Add To Theme', value: 'Higheststage' },
            { label: 'Last Modified Date', value: 'Date' },
            { label: 'Firm Name', value: 'firmname' },
            { label: 'Tier', value: 'Tier' },
        ];
    }
    valuesortingIntermediary ='Last Interaction Date';
    get optionsforsortingIntermediary(){
        return [
            { label: 'Last Interaction Date', value: 'Last Interaction Date' },
            { label: 'Add To Theme', value: 'Higheststage' },
            { label: 'Last Modified Date', value: 'Date' },
            { label: 'Firm Name', value: 'firmname' },
            { label: 'Tier', value: 'Tier' },
            { label: 'Deal Sourced', value: 'DealSourced' },
        ];
    }

    valuesortingCompany = 'Last Interaction Date';
    get optionsforsortingCompany() {
        return [
            { label: 'Last Interaction Date', value: 'Last Interaction Date' },
            { label: 'Add To Theme', value: 'Higheststage' },
            { label: 'Last Modified Date', value: 'Date' },     
            { label: 'Revenue', value: 'Revenue' },
            { label: 'Firm Name', value: 'firmname' },
            { label: 'Tier', value: 'Tier' },
            { label: 'Employees', value: 'Employees' },
        ];
    }

    valuesortingCompany = 'Last Interaction Date';
    get optionsforsortingContact() {
        return [
            { label: 'Last Interaction Date', value: 'Last Interaction Date' },
            { label: 'Add To Theme', value: 'Higheststage' },
            { label: 'Last Modified Date', value: 'Date' },
        ];
    }

    valuesortingDeals = 'Stage';
    get optionsforsortingDeals() {
        return [
            { label: 'Stage', value: 'Stage' },
            { label: 'Add To Theme', value: 'addtotheme' },
            { label: 'Date Received', value: 'Date Received' },
        ];
    }

    valuesortingFundraising = 'Stage';
    get optionsforsortingFundraising(){
        return [
            { label: 'Stage', value: 'Stage' },
            { label: 'Add To Theme', value: 'addtotheme' },
        ];
    }

    valuesortingFund = 'Add To Theme';
    get optionsforsortingFund(){
        return [
            { label: 'Add To Theme', value: 'addtotheme' },
        ];
    }
    
    handleChangesorting(event) {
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
        .text_des button.slds-button{
            color: #181818;
            cursor: text;
            text-decoration: none;
        }
        .text_des:hover{
            text-decoration: none;
        }
        .power-btn button.slds-button{
            white-space: nowrap !important;
            text-overflow: ellipsis !important;
            max-width: 150px !important;
            display: block !important;
            overflow: hidden !important;
        }
        .slds-button:active,
        .slds-button:focus {
            border: none !important;
            box-shadow: none !important;
        }
        .sortedbycss .slds-listbox__option-icon{
            display:none;
        }
        .sortedbycss .slds-listbox__option {
            padding: 10px 10px;
        }
        .sortedbycss .slds-listbox{
            z-index: 9;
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
           
        .slds-grid_vertical-align-center{
            justify-content:center;
        }
        .addMinus .slds-icon{
            fill: #0176d3 !important;
        }
        .heightDataTable .slds-th__action{
            background: #f3f3f3 !important;
            box-shadow: none;
        }
        .heightDataTable .slds-table--bordered:not(.slds-no-row-hover) tbody tr:focus>td:not(.slds-has-focus), .slds-table--bordered:not(.slds-no-row-hover) tbody tr:focus>th:not(.slds-has-focus), .slds-table--bordered:not(.slds-no-row-hover) tbody tr:hover>td:not(.slds-has-focus), .slds-table--bordered:not(.slds-no-row-hover) tbody tr:hover>th:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:focus>td:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:focus>th:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:hover>td:not(.slds-has-focus), .slds-table_bordered:not(.slds-no-row-hover) tbody tr:hover>th:not(.slds-has-focus) {
            box-shadow: none;
        }
        .heightDataTable .slds-has-focus.slds-is-resizable .slds-th__action,
        .heightDataTable .slds-has-focus.slds-is-resizable .slds-th__action:focus,
        .heightDataTable .slds-has-focus.slds-is-resizable .slds-th__action:hover,
        .heightDataTable .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover,
        .heightDataTable .slds-is-resizable .slds-th__action:focus,
        .heightDataTable .slds-is-resizable .slds-th__action:focus:hover,
        .heightDataTable .slds-table th:focus,
        .heightDataTable .slds-table th.slds-has-focus,
        .heightDataTable .slds-table [role="gridcell"]:focus,
        .heightDataTable .slds-table [role="gridcell"].slds-has-focus,
        .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover > th,
        .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover > td,
        .heightDataTable .slds-button:focus{
          box-shadow: none !important;
        } 
        .heightDataTable .slds-th__action:focus, .slds-th__action:hover,
        .heightDataTable .slds-table tr:hover{
          box-shadow: none !important;
        } 
        .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .heightDataTable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .heightDataTable  .slds-table:not(.slds-no-row-hover) tbody tr:hover>td, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>th, .tableHeader .slds-table:not(.slds-no-row-hover) tbody tr:hover>td{
            background: none !important;
        }
        .sortedbycss .slds-combobox__input{
            border: none;
            background: none;
            padding-top: 1px;
            padding-left: 5px;
        }
        .sortedbycss .slds-dropdown_fluid{
            min-width: 7rem !important;
            max-width: 100% !important;
            width: 100% !important;
            z-index:9;
        }
        .sortedbycss .slds-combobox__input:focus, .slds-combobox__input.slds-has-focus{
            box-shadow: none;
        }
        .sortedbycss label.slds-form-element__label{
            display: none;
        }
        .sortedbycss .slds-icon-utility-down .slds-icon{
            fill:#0176d3;
        }
        .sortedbycss .slds-combobox__input-value{
            color:#0176d3;
            padding-left: 5px;
            padding-right: 25px;
        }`;
        this.template.querySelector('.main-Container')?.appendChild(style);
   
        let navigation = document.createElement('style'); 
        navigation.innerText='.removeHyperlink .slds-nav-vertical__action{text-decoration: none;padding: 10px 24px;}';
        this.template.querySelector('lightning-vertical-navigation-item-badge').appendChild(navigation);
        this.isDataTable = false;
        let DealDataTableBox = document.createElement('style');
        DealDataTableBox.innerText = '.heightDataTable .slds-table td:last-child{color: #585858; height:40px;}';
        //this.template.querySelector('lightning-datatable').appendChild(DealDataTableBox); 

}
// jagriti
}