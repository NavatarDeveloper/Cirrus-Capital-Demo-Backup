import { LightningElement, api, track } from 'lwc';

export default class Customer_experience_management extends LightningElement {

    @api recordId;

    isDeafultGrid = false;
    isCustomeExpManagement = true;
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
    resultText='Advisor';
    @track refreshCheck = false;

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
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);

    }

    onFundClick(){
        const element = this.template.querySelector('[data-id="fund_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.resultText='Fund';
        this.isPreviewIamge = true;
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
        this.isDataTableFundraising = false; 
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;
        this.isDataTableThemeClick = false;
        this.isDataTableFilesClick = false;
        this.isDataTableClipClick = false;
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);
    }


    onFundraisingClick(){
        const element = this.template.querySelector('[data-id="fundraising_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.resultText='Fundraisings';
        this.isPreviewIamge = true;
        this.isDataTableFundraising = false;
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
        if(event.detail.action.name==='interactionnameType') {
            const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
            objChild.openModal();
        }
        else if(event.detail.action.name==='lognote'){
            const objChild = this.template.querySelector('c-view-call-popup');
            objChild.openModal();
        }
    }
    handleViewAction(event){
        (event.detail.action.name==='viewall') 
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);
    }

    connectedCallback(){

        if (this.recordId == 'a0p8c000006BHWzAAO') {
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeaflutGrid=false;
            this.isDeafultGrid = false;
            this.isCustomeExpManagement = true;
        }


       

    } 

    companyData = [
        {lognoteIcon: 'utility:new_direct_message',entityType: 'Bilot', entityTypeUrl:'www.google.com', descriptionType: 'Bilot PLC develops and implements cloud-based and intelligent business environments and agile applications tailored to its customer needs. Its solutions include software development, service and solution planning, project services, and maintenance. The company\'s solutions help large and medium-sized enterprises improve their customer acquisition, multi-channel sales, and digital customer service and to develop the associated data analytics.', descriptionUrl: 'www.google.com', entityType1: '', lastInteractionDate: '11/17/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'From: rlozano@cirruscapitals.com \nTo: dcollinger@tlk.com \nCc: lmurphy@cirruscapitals.com ; tpaiva@tlk.com \n\nHi Del Collinger, \n\nVery happy to catch on these topics. Are you free on Monday? My schedule is \n\relatively flexible that day - please suggest a time that works for you. \n\nThank you, \nDel \n\nRobert Lozano \nPartner, Cirrus Capital', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/07/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
        {lognoteIcon: 'utility:new_direct_message',entityType: 'SiteKick', entityTypeUrl:'www.google.com', descriptionType: 'Developer of construction job site monitoring and reporting platform intended to effortlessly monitor and report on critical construction site activities. The company\'s platform offers site monitoring, visibility, manpower tracking, environmental monitoring with custom alerts and notifications and data collection and reporting, enabling clients to optimize construction processes and increase efficiency.', descriptionUrl: 'www.google.com', entityType1: '', lastInteractionDate: '11/10/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'From: lmurphy@cirruscapitals.com \n To: dstreiler@CCC.com \nDarren, \n\nDo you have time next week to discuss a divestiture opportunity from Corporate Call Centre? \n\nThanks, \n\nRob \n\nRobert Lozano \n\nPartner, Cirrus Capital', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/07/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
        {lognoteIcon: 'utility:new_direct_message',entityType: 'Keydabra', entityTypeUrl:'www.google.com', descriptionType: 'Developer of a digital intelligence platform intended to utilize the data to help strengthen the customer experience. The company\'s platform measures and quantifies the digital experiences of each user and then express those experiences as an overall score, enabling clients to benchmark and compare engagement across consumer-facing industries, verticals, and platforms.', descriptionUrl: 'www.google.com', entityType1: '', lastInteractionDate: '11/05/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'From: lmurphy@cirruscapitals.com \nTo: tpaiva@talkdesk.com \nTiago, \n\nDo you have time next week to discuss a divestiture opportunity from TalkDesk? \n\nThanks, \n\nRob \n\nRobert Lozano \nPartner, Cirrus Capital', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/07/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
        {lognoteIcon: 'utility:new_direct_message',entityType: 'LoudNClear', entityTypeUrl:'www.google.com', descriptionType: 'Developer of customer engagement software intended to help businesses to enhance their customer experience. The company\'s platform helps to manage customer data and analyzes past customer behavior patterns to create predictions, enabling organizations to easily manage their customers on multiple communication channels and make better decisions.', descriptionUrl: 'www.google.com', entityType1: '', lastInteractionDate: '11/22/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'From: lmurphy@cirruscapitals.com \nTo: gsharma@helpwire.com \nHi Gaurav, \n\nHope all is well. \n\nIt has been awhile since we last connected. \n\nI was hoping to find time for a brief catch up call this week or next. \n\nInterested to hear how things have been on your end and latest with respect to m&a and strategy plans as we head into 2023. \n\nWe continue to maintain a vast array of active and interested buyers for any divestitures which you are currently or may consider and am interested if there is any update at this time. \n\nI look forward to catching up. \n\nBest, \nLauren', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/07/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
        {lognoteIcon: 'utility:new_direct_message',entityType: 'Qumata', entityTypeUrl:'www.google.com', descriptionType: 'Provider of life and health insurance underwriting services intended to save the time required for application procedures. The company\'s platform is focused on transforming underwriting for life and health insurers, retaining the same level of accuracy, whilst improving customer experience, enabling insurers to realize new revenue opportunities.', descriptionUrl: 'www.google.com', entityType1: '', lastInteractionDate: '11/16/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'From: lmurphy@cirruscapitals.com \nTo: jeffrey.milton@unity.co.uk \n\nHi Jeffrey, \n\nHope all is well. \n\nIt has been awhile since we last connected. \n\nI was hoping to find time for a brief catch up call this week or next. \n\nInterested to hear how things have been on your end and latest with respect to m&a and strategy plans as we head into 2023. \n\nWe advised on multiple transactions in the space over 2022 including American Techlab & TLK Group, would be great to share what we learnt and see how we align. \n\nI look forward to catching up. \n\nBest, \n\nLauren ', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/07/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
    ];

    companyDataMain = [
        {lognoteIcon: 'utility:new_direct_message',entityType: 'Bilot', entityTypeUrl:'www.google.com', descriptionType: 'Bilot PLC develops and implements cloud-based and intelligent business environments and agile applications tailored to its customer needs. Its solutions include software development, service and solution planning, project services, and maintenance. The company\'s solutions help large and medium-sized enterprises improve their customer acquisition, multi-channel sales, and digital customer service and to develop the associated data analytics.', descriptionUrl: 'www.google.com', entityType1: '', lastInteractionDate: '11/17/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'From: rlozano@cirruscapitals.com \nTo: dcollinger@tlk.com \nCc: lmurphy@cirruscapitals.com ; tpaiva@tlk.com \n\nHi Del Collinger, \n\nVery happy to catch on these topics. Are you free on Monday? My schedule is \n\relatively flexible that day - please suggest a time that works for you. \n\nThank you, \nDel \n\nRobert Lozano \nPartner, Cirrus Capital', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/07/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
        {lognoteIcon: 'utility:new_direct_message',entityType: 'SiteKick', entityTypeUrl:'www.google.com', descriptionType: 'Developer of construction job site monitoring and reporting platform intended to effortlessly monitor and report on critical construction site activities. The company\'s platform offers site monitoring, visibility, manpower tracking, environmental monitoring with custom alerts and notifications and data collection and reporting, enabling clients to optimize construction processes and increase efficiency.', descriptionUrl: 'www.google.com', entityType1: '', lastInteractionDate: '11/10/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'From: lmurphy@cirruscapitals.com \n To: dstreiler@CCC.com \nDarren, \n\nDo you have time next week to discuss a divestiture opportunity from Corporate Call Centre? \n\nThanks, \n\nRob \n\nRobert Lozano \n\nPartner, Cirrus Capital', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/07/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
        {lognoteIcon: 'utility:new_direct_message',entityType: 'Keydabra', entityTypeUrl:'www.google.com', descriptionType: 'Developer of a digital intelligence platform intended to utilize the data to help strengthen the customer experience. The company\'s platform measures and quantifies the digital experiences of each user and then express those experiences as an overall score, enabling clients to benchmark and compare engagement across consumer-facing industries, verticals, and platforms.', descriptionUrl: 'www.google.com', entityType1: '', lastInteractionDate: '11/05/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'From: lmurphy@cirruscapitals.com \nTo: tpaiva@talkdesk.com \nTiago, \n\nDo you have time next week to discuss a divestiture opportunity from TalkDesk? \n\nThanks, \n\nRob \n\nRobert Lozano \nPartner, Cirrus Capital', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/07/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
        {lognoteIcon: 'utility:new_direct_message',entityType: 'LoudNClear', entityTypeUrl:'www.google.com', descriptionType: 'Developer of customer engagement software intended to help businesses to enhance their customer experience. The company\'s platform helps to manage customer data and analyzes past customer behavior patterns to create predictions, enabling organizations to easily manage their customers on multiple communication channels and make better decisions.', descriptionUrl: 'www.google.com', entityType1: '', lastInteractionDate: '11/22/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'From: lmurphy@cirruscapitals.com \nTo: gsharma@helpwire.com \nHi Gaurav, \n\nHope all is well. \n\nIt has been awhile since we last connected. \n\nI was hoping to find time for a brief catch up call this week or next. \n\nInterested to hear how things have been on your end and latest with respect to m&a and strategy plans as we head into 2023. \n\nWe continue to maintain a vast array of active and interested buyers for any divestitures which you are currently or may consider and am interested if there is any update at this time. \n\nI look forward to catching up. \n\nBest, \nLauren', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/07/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
        {lognoteIcon: 'utility:new_direct_message',entityType: 'Qumata', entityTypeUrl:'www.google.com', descriptionType: 'Provider of life and health insurance underwriting services intended to save the time required for application procedures. The company\'s platform is focused on transforming underwriting for life and health insurers, retaining the same level of accuracy, whilst improving customer experience, enabling insurers to realize new revenue opportunities.', descriptionUrl: 'www.google.com', entityType1: '', lastInteractionDate: '11/16/2022', lastInteractionDateUrl:'www.google.com', interactionNotesType:'From: lmurphy@cirruscapitals.com \nTo: jeffrey.milton@unity.co.uk \n\nHi Jeffrey, \n\nHope all is well. \n\nIt has been awhile since we last connected. \n\nI was hoping to find time for a brief catch up call this week or next. \n\nInterested to hear how things have been on your end and latest with respect to m&a and strategy plans as we head into 2023. \n\nWe advised on multiple transactions in the space over 2022 including American Techlab & TLK Group, would be great to share what we learnt and see how we align. \n\nI look forward to catching up. \n\nBest, \n\nLauren ', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/07/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
        {lognoteIcon: 'utility:new_direct_message',entityType: 'SimplicityDX', entityTypeUrl:'www.google.com', descriptionType: 'Developer of a customer experience analytics platform designed to help brands identify and fix costly eCommerce revenue leaks. The company\'s platform helps to highlights issues that impact revenue and brand reputation by uniquely combining traditional analytics with inventory data and customer feedback, enabling clients to adjust campaigns in-flight to deliver better experiences that impact revenue and brand reputation.', descriptionUrl: 'www.google.com', entityType1: '', lastInteractionDate: '', lastInteractionDateUrl:'www.google.com', interactionNotesType:'', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/07/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
        {lognoteIcon: 'utility:new_direct_message',entityType: 'Galgal', entityTypeUrl:'www.google.com', descriptionType: 'Developer of a financial application intended to bring efficient banking solutions to the youth. The company\'s application facilitates to use artificial intelligence and intends to invest in product development to rapidly enhance customer experience and focus on offering features that can enhance the neo-banking experience, enabling youth to have a money management application.', descriptionUrl: 'www.google.com', entityType1: '', lastInteractionDate: '', lastInteractionDateUrl:'www.google.com', interactionNotesType:'', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/07/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
        {lognoteIcon: 'utility:new_direct_message',entityType: 'Standard AI', entityTypeUrl:'www.google.com', descriptionType: 'Developer of autonomous checkout technology designed to streamline operations for brick-and-mortar retailers. The company\'s technology uses artificial intelligence and lets consumers shop and pay without scanning items or stopping to pay in addition to accepting both cash and credit payments, enabling retailers to reduce labor costs, improve the customer experience and increase profit margins.', descriptionUrl: 'www.google.com', entityType1: '', lastInteractionDate: '', lastInteractionDateUrl:'www.google.com', interactionNotesType:'', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/07/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
        {lognoteIcon: 'utility:new_direct_message',entityType: 'Bricz', entityTypeUrl:'www.google.com', descriptionType: 'Provider of business solutions intended for organizations to build a robust supply chain. The company offers services using an online platform that uses machine learning to identify when better shipping options drive online demand and optimal customer experience and uses analysis, implementation, optimization, and warehouse robotics to integrate this information with the supply chain systems, enabling clients to optimize revenue by driving middle-mile logistics.', descriptionUrl: 'www.google.com', entityType1: '', lastInteractionDate: '', lastInteractionDateUrl:'www.google.com', interactionNotesType:'', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/07/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
        {lognoteIcon: 'utility:new_direct_message',entityType: 'Bruviti', entityTypeUrl:'www.google.com', descriptionType: 'Developer of a predictive analytics software designed to deliver better customer engagement through automated problem triage. The company\'s software focuses on creating artificial intelligence, big-data analytics, and machine-learning models for providing fault prediction, part prediction, case-based reasoning, and expert guidance, enabling businesses to benefit from faster call resolution and optimized inventory management and offer efficient omnichannel customer experience.', descriptionUrl: 'www.google.com', entityType1: '', lastInteractionDate: '', lastInteractionDateUrl:'www.google.com', interactionNotesType:'', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/07/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
        {lognoteIcon: 'utility:new_direct_message',entityType: 'Lentra', entityTypeUrl:'www.google.com', descriptionType: 'Developer of an online lending platform designed to simplify digital inclusion that makes loan approvals faster and more seamless. The company\'s artificial intelligence-driven modular architecture helps banks create customized lending products and customer experiences, resulting in increased access to the new customer base, reduced non-performing assets, and improved operational efficiencies, enabling clients to fuel their lending ambitions through digital transformation.', descriptionUrl: 'www.google.com', entityType1: '', lastInteractionDate: '', lastInteractionDateUrl:'www.google.com', interactionNotesType:'', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/07/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
        {lognoteIcon: 'utility:new_direct_message',entityType: 'Agent IQ', entityTypeUrl:'www.google.com', descriptionType: 'Developer of a customer engagement platform designed to increase customer satisfaction, enhance customer relationships, and improve service efficiency. The company\'s platform gives a high-touch, high-tech, omnichannel experience powered by AI that provides a unique way for financial institutions to deliver proactive service to their customers and automate mundane tasks, enabling financial institutions to have real-time insight into what customers are talking about and let them respond proactively by assisting them.', descriptionUrl: 'www.google.com', entityType1: '', lastInteractionDate: '', lastInteractionDateUrl:'www.google.com', interactionNotesType:'', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/07/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
        {lognoteIcon: 'utility:new_direct_message',entityType: 'Maxinsight', entityTypeUrl:'www.google.com', descriptionType: 'Provider and developer of a full stack platform designed for real-time data analysis of customer experience. The company combines Natural Language Processing (NLP), customer experience insights and customer operation, enabling clients with real-time monitoring of customer experience.', descriptionUrl: 'www.google.com', entityType1: '', lastInteractionDate: '', lastInteractionDateUrl:'www.google.com', interactionNotesType:'', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/07/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
        {lognoteIcon: 'utility:new_direct_message',entityType: 'Salesfire', entityTypeUrl:'www.google.com', descriptionType: 'Developer of software as a service-based platform designed to specialize in conversion rate optimization and intelligent personalization. The company\'s platform helps to replicate the experience of an in-store sales assistant online by intelligently recommending products and creating a personalized customer experience including behavioral overlays designed for customer retention, intelligent site search, and upselling recommendations, enabling eCommerce clients to enhance online store for maximum sales potential and increase revenue for minimal outlay.', descriptionUrl: 'www.google.com', entityType1: '', lastInteractionDate: '', lastInteractionDateUrl:'www.google.com', interactionNotesType:'', interactionNotesUrl: 'www.google.com', addedToThemeOn:'11/07/2022', addedToThemeOnUrl:'www.google.com', lognote: 'Log Notes'},
       
    ];

    data_Intermediatory = [
        {lognoteIcon: 'utility:new_direct_message',entityTypeUrl: 'www.google.com', entityType: 'BlackArch Partners',  descriptionUrl:'www.google.com', descriptionType: 'BlackArch Partners is a middle-market investment banking firm, offering a full spectrum of advisory services to owner-operators, families, and financial sponsors. BlackArch advises clients on all elements of a transaction, from strategic positioning to closing. The firm specializes in the areas of mergers and acquisitions advisory, debt recapitalization, transitional or growth capital, minority partnerships, and change-of-control transactions. BlackArch was founded in 2010 and is based in Charlotte, North Carolina. The firm operates as a subsidiary of Regions Financial.', interactiondateType:'11/20/2022', interactionNotesUrl: 'www.google.com', interactionNotesType: 'Hi Cirrus Capital team, \n\nWe would like to setup a call time to discuss our interest in Aimia further. \n\nWe are going to loop in our colleagues from our Singapore office (in copy) as well for this transaction. \n\nDoes tomorrow (11/7) at 3pm PT work for your side? \n\nThank you,', addedToThemeOnType:'11/07/2022',  lognote: 'Log Notes'},
        {lognoteIcon: 'utility:new_direct_message',entityTypeUrl: 'www.google.com', entityType: 'Guggenheim Partners',  descriptionUrl:'www.google.com', descriptionType: 'Guggenheim Partners is an independent, privately held, and diversified financial services firm established in 1999 and based in New York City, New York. The firm provides investment management products and services, investment advisory services, and investment banking and capital markets services. Guggenheim also makes direct private investments in merchant banking capacity. Guggenheim Partners provides its services to individuals including high-net-worth individuals, institutional investors, family offices, endowments, foundations, insurance companies, pension plans, and other financial institutions.', interactiondateType:'02/11/2022', interactionNotesUrl: 'www.google.com', interactionNotesType: 'Discussed where we were coming out on Project Abril, verbally gave range of low to mid 400\'s, he highly encouraged us to put down in writing. Going to submit offer at 425-450mm', addedToThemeOnType:'11/07/2022',  lognote: 'Log Notes'},
        {lognoteIcon: 'utility:new_direct_message',entityTypeUrl: 'www.google.com', entityType: 'Jefferies Financial Group',  descriptionUrl:'www.google.com', descriptionType: 'Established in 1962, Jefferies Financial Group is a global investment bank and institutional securities firm serving the growing and mid-sized companies and their investors and is headquartered in New York City, New York. The firm provides investment banking, sales and trading, research, and asset management services to a diverse range of corporate clients, institutional investors, and high net worth individuals. Jefferies specializes in an array of sectors, including aerospace and defense, business services, consumer energy, financial services, gaming and leisure, healthcare, industrials, maritime, media, real estate and lodging, technology, and telecommunications, with a dedicated private equity coverage group.', interactiondateType:'07/11/2022', interactionNotesUrl: 'www.google.com', interactionNotesType: 'Thank you for executing the Confidentiality Agreement for Project Edmund. Please find attached the Information Memorandum (IM) and Process Letter, which provides a detailed overview of the opportunity and sets out timing and next steps for the sale.  You will note that the due date for Non-Binding Indicative Offers is Monday 4th December', addedToThemeOnType:'11/07/2022',  lognote: 'Log Notes'},
        {lognoteIcon: 'utility:new_direct_message',entityTypeUrl: 'www.google.com', entityType: 'Lazard Middle Market',  descriptionUrl:'www.google.com', descriptionType: 'Established in 1978 Lazard Middle Market is an investment banking firm situated in Minneapolis, Minnesota. The firm provides financial and strategic advice in the areas of mergers and acquisitions, restructuring, and placements of equity and debt to mid-sized companies. LMM caters to the business services and education, food and consumer retail, healthcare, industrials, telecommunications, media, and technology sectors.', interactiondateType:'11/17/2022', interactionNotesUrl: 'www.google.com', interactionNotesType: 'Had lunch to Danny from Bilot. He said they\'re looking to disvest within the next 12 months and that we should follow up in 6 months', addedToThemeOnType:'11/07/2022',  lognote: 'Log Notes'},
        {lognoteIcon: 'utility:new_direct_message',entityTypeUrl: 'www.google.com', entityType: 'Lincoln International',  descriptionUrl:'www.google.com', descriptionType: 'Founded in 1996, Lincoln International is a global investment banking firm headquartered in Chicago, Illinois. The firm offers advisory services including mergers and acquisitions and capital markets advisory for the mid-market, valuations and fairness opinions, and joint ventures and partnering advisory services. Lincoln International caters to aerospace and defense, automotive and truck, building and infrastructure, business services, chemicals, consumer, distribution, electronics, energy and power, financial institutions, food and beverage, healthcare, industrials, packaging, and media industries.', interactiondateType:'11/22/2022', interactionNotesUrl: 'www.google.com', interactionNotesType: 'Thank you for sending over Project Tarvos. \nMy colleague Sammy will follow up shortly with nda. \nWe look forward to reviewing further. ', addedToThemeOnType:'11/07/2022',  lognote: 'Log Notes'},
        
    ];
    

    companyColumns= [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Description', fieldName: 'descriptionUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'descriptionType',},variant:'base' , tooltip: {fieldName: 'descriptionType'}}},
        { label: 'Entity Type', fieldName: 'entityTypeUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'entityType1',},variant:'base' , tooltip: {fieldName: 'entityType1'}}},
        { label: 'Last Interaction Date', fieldName: 'lastInteractionDateUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'lastInteractionDate',},variant:'base' ,name:'lastInteractionDate', tooltip: {fieldName: 'lastInteractionDate'}}},
        { label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}}, 
        { label: 'Added To Theme On', fieldName: 'addedToThemeOnUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addedToThemeOn',},variant:'base' , tooltip: {fieldName: 'addedToThemeOn'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},              
    ];

      

    

    columns_Intermediatory = [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},

        { label: 'Description', fieldName: 'descriptionUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'descriptionType',},variant:'base' , tooltip: {fieldName: 'descriptionType'}}},

        { label: 'Entity Type', fieldName: 'entityTypeUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'entityTypeType',},variant:'base' , tooltip: {fieldName: 'entityTypeType'}}},
        
        { label: 'Last Interaction Date', fieldName: 'interactiondateTypeUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' ,name:'interactiondateType', tooltip: {fieldName: 'interactiondateType'}}},

        { label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}}, 

        { label: 'Added To Theme On', fieldName: 'addedToThemeOnUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addedToThemeOnType',},variant:'base' , tooltip: {fieldName: 'addedToThemeOnType'}}},

        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},              
    ];

    

    

    columns_contact = [
        { label: 'Contact Name', hideDefaultActions: true,fieldName: 'entityTypeUrl', type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},

        { label: 'Firm Name', fieldName: 'firmNameUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},

        { label: 'Description', fieldName: 'descriptionUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'descriptionType',},variant:'base' , tooltip: {fieldName: 'descriptionType'}}},

        { label: 'Last Interaction Date', fieldName: 'lastInteractionDateUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'lastInteractionDateType',},variant:'base' ,name:'lastInteractionDateType', tooltip: {fieldName: 'lastInteractionDateType'}}},

        { label: 'Interaction  Notes', fieldName: 'InteractionNoteUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'InteractionNoteType',},variant:'base' ,name:'InteractionNoteType', tooltip: {fieldName: 'InteractionNoteType'}}},

        { label: 'Added To Theme On', fieldName: 'addedThemeOnUrl', type: 'url',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addedThemeOnType',},variant:'base' , tooltip: {fieldName: 'F'}}},
         
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},                
    ];

    

    columns_deal = [
        { label: 'Deal Name', fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},

        { label: 'Firm Name', fieldName: 'firmNameUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},

        { label: 'Stage', fieldName: 'stage',hideDefaultActions: true, type: 'text',sortable: false,},

        { label: 'Comments', fieldName: 'description', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'description',},variant:'base' , tooltip: {fieldName: 'description'}}},
        // { label: 'Comments', fieldName: 'description',hideDefaultActions: true, type: 'text'}, 

        { label: 'Date Received', fieldName: 'interactiondateURL', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' ,tooltip: {fieldName: 'interactiondateType'}}},

        { label: 'Added To Theme On', fieldName: 'interactiondateURL', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' , tooltip: {fieldName: 'interactiondateType'}}},
        

        { label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}}    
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
        this.template.querySelector('lightning-datatable').appendChild(DealDataTableBox); 

}
}