import { LightningElement, api, track } from 'lwc';
import Capstone_Partners_BPO	 from '@salesforce/resourceUrl/Capstone_Partners_BPO';
import { NavigationMixin } from 'lightning/navigation';
//import interactions from '@salesforce/resourceUrl/interactions';
import themecompanies from '@salesforce/resourceUrl/themecompanies';
import cryptoCompanies from '@salesforce/resourceUrl/cryptoCompanies';
import themefinancialSponsors from '@salesforce/resourceUrl/themefinancialSponsors';
import cryptofinancialSponsors from '@salesforce/resourceUrl/cryptofinancialSponsors';
import strategicsCorporates1 from '@salesforce/resourceUrl/strategicsCorporates1';
import cryptostrategicsCorporates from '@salesforce/resourceUrl/cryptostrategicsCorporates';
import advisory from '@salesforce/resourceUrl/advisory';
import capitalRaise from '@salesforce/resourceUrl/capitalRaise';
import sellSideDeal from '@salesforce/resourceUrl/sellSideDeal';
import clips from '@salesforce/resourceUrl/clips';
import contactTable from '@salesforce/resourceUrl/contactTable';
import ESGInvestmentBank from '@salesforce/resourceUrl/ESGInvestmentBank';
import SentureELclips from '@salesforce/resourceUrl/SentureELclips';
import SentureELCompany from '@salesforce/resourceUrl/SentureELCompany';
import SentureFinancialSponsors from '@salesforce/resourceUrl/SentureFinancialSponsors';
import SentureContactTable from '@salesforce/resourceUrl/SentureContactTable';
import SentureServiceProvider from '@salesforce/resourceUrl/SentureServiceProvider';
import ESGServiceProvider from '@salesforce/resourceUrl/ESGServiceProvider';
import ESGTheme from '@salesforce/resourceUrl/ESGTheme';
import SentureELGTheme from '@salesforce/resourceUrl/SentureELGTheme';
import DealSizeAllCompany from '@salesforce/resourceUrl/DealSizeAllCompany';
import PayrollBenefitDealAllClips from '@salesforce/resourceUrl/PayrollBenefitDealAllClips';
import PayRollFinancialSponsors from '@salesforce/resourceUrl/PayRollFinancialSponsors';
import PayrollInvestmentBank from '@salesforce/resourceUrl/PayrollInvestmentBank';
import PayRollSeviceProvider from '@salesforce/resourceUrl/PayRollSeviceProvider';
import DealSizeAllContacts from '@salesforce/resourceUrl/DealSizeAllContacts';
import PayRollTheme from '@salesforce/resourceUrl/PayRollTheme';
import ESGEnergyThemesNew from '@salesforce/resourceUrl/ESGEnergyThemesNew';
import ESGEnergyCompanies from '@salesforce/resourceUrl/ESGEnergyCompanies';
import ESGInvestors from '@salesforce/resourceUrl/ESGInvestors';



export default class ThemeCategories extends NavigationMixin(LightningElement) {
    Capstone_Partners_BPO_url = Capstone_Partners_BPO;
   @api recordId;

    isDeafultGrid = true;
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
    @api isCategoriesOne = false;
    @api isCategoriesTwo = false;
    isCapitalRaise = false;
    isDataTableStrategicsCorporatesClick = false;
    isInvestmentBank = false;
    isAdvisoor = true;
    isIntraction = false;
    isESGEnergy=false;
    isInvestor = false;
    isInvestorForESG = false;
    isActualRecordCount = true;
    isDefaultCount = false;

    /*@track interactionsDataMain = [];
    @track interactionsData = [];*/

    @track companyDataMain = [];
    @track companyData = [];

    @track financialSponsorsDataMain = [];
    @track financialSponsorsData = [];

    @track strategicsCorporatesDataMain = [];
    @track strategicsCorporatesData = [];

    @track advisoryData = [];
    @track advisoryDataMain = [];

    @track capitalRaiseData = [];
    @track capitalRaiseDataMain = [];

    @track sellSideDealData = [];
    @track sellSideDealDataMain = [];

    @track clipsData = [];
    @track clipsDataMain = [];

    @track contactData = [];
    @track contactDataMain = [];

    @track investmentBankData = [];
    @track investmentBankDataMain = [];

    @track serviceProviderMain = [];
    @track serviceProviderData = [];

    @track themeDataMain = [];
    @track themeData = [];

    @track investorsDataMain = [];
    @track investorsData = [];

    allCategoryCount;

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
        this.isDataTableStrategicsCorporatesClick = false;
        this.isCapitalRaise = false;
        this.isInvestmentBank = false;
        this.isInvestor = false;
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);
    }

    onAdvisorClick(){
        const element = this.template.querySelector('[data-id="fundraising_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.resultText='Advisory';

        this.isDataTableStrategicsCorporatesClick = false;
        this.isDataTableContactClick = false;
        this.isPortfolioCompany = false;
        this.isLimitedPartner  = false;
        this.isLenders = false;
        this.isDataTableIntermediaryClick = false;
        this.isInstitutions = false;
        this.isCompanyTable = false;
        this.isDeafultGrid = false;
        this.isadvisorable = true; 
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
        this.isDataTableStrategicsCorporatesClick = false;
        this.isCapitalRaise = false;
        this.isInvestmentBank = false;
        this.isInvestor = false;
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
        this.isDataTableStrategicsCorporatesClick = false;
        this.isCapitalRaise = false;
        this.isInvestmentBank = false;
        this.isInvestor = false;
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
        this.isDataTableStrategicsCorporatesClick = false;
        this.isCapitalRaise = false;
        this.isInvestmentBank = false;
        this.isInvestor = false;
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);

    }

    onStrategicsCorporatesClick(){
        const element = this.template.querySelector('[data-id="strategics_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.resultText='Strategics Corporates';

        this.isDataTableStrategicsCorporatesClick = true;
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
        this.isDataTableServiceProvider = false;
        this.isDataTableStrategicsCorporatesClick = true;
        this.isCapitalRaise = false;
        this.isInvestmentBank = false;
        this.isInvestor = false;
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);

    }

    onCapitalClick(){
        const element = this.template.querySelector('[data-id="capitalRaise_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.resultText='Capital Raise';

        this.isCapitalRaise = true;
        this.isDataTableStrategicsCorporatesClick = false;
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
        this.isDataTableServiceProvider = false;
        this.isDataTableStrategicsCorporatesClick = false;
        this.isInvestmentBank = false;
        this.isInvestor = false;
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
        this.isDataTableStrategicsCorporatesClick = false;
        this.isCapitalRaise = false;
        this.isInvestmentBank = false;
        this.isInvestor = false;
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
        this.isDataTableStrategicsCorporatesClick = false;
        this.isCapitalRaise = false;
        this.isInvestmentBank = false;
        this.isInvestor = false;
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
        this.isDataTableStrategicsCorporatesClick = false;
        this.isCapitalRaise = false;
        this.isInvestmentBank = false;
        this.isInvestor = false;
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
        this.isDataTableStrategicsCorporatesClick = false;
        this.isCapitalRaise = false;
        this.isInvestmentBank = false;
        this.isInvestor = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }    

    onInvestmentBank(){
        const element = this.template.querySelector('[data-id="investmentBank_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.resultText='Investment Bank';
        this.isInvestmentBank = true;        
        this.isDataTableFilesClick = false;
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
        this.chckBoxAdvisor = false;
        this.cancelSave = false;
        this.addDisableinter = false;
        this.isDataTableServiceProvider = false;
        this.isDataTableStrategicsCorporatesClick = false;
        this.isCapitalRaise = false;
        this.isInvestor = false;
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onInvestorClick(){
        const element = this.template.querySelector('[data-id="investors_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
        this.resultText='Investors';
        this.isInvestor = true;
        this.isDataTableServiceProvider = false;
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
        this.isDataTableStrategicsCorporatesClick = false;
        this.isCapitalRaise = false;
        this.isInvestmentBank = false;
        const scrollOptions = {top: 0}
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
        this.InvestmentBank();
        this.InstitutionsClick();
        this.PortfolioCompaniesClick();
        this.LimitedPartnersClick();
        this.LenderssClick();
        this.ThemesClick();
        this.ServiceProviderClick();
        this.ClipsClick();
        this.FilesClick();
        this.InvestorClick();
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
    InvestmentBank(){
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="investmentBank_id"]');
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

    InvestorClick(){
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="investors_id"]');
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
        this.onInvestmentBank();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    delFinencialSponser(){
        this.onIntermedediaryClick();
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
    delInvestmentBank(){
        this.onInvestmentBank();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    delServiceProvider(){
        this.onServiceProviderClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }

    delInvestor(){
        this.onInvestorClick();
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
        //alert('Hi');
        if(event.detail.action.name==='interactionnameType') {
            const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
            objChild.openModal();
        }
        else if(event.detail.action.name==='lognote'){
            const objChild = this.template.querySelector('c-view-call-popup');
            objChild.openModal();
        }

        else if(event.detail.row.entityType==='Renewables Q&A'){
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_Homeclips();
        }

        else if(event.detail.row.entityType==='Summary of Key Conversations with Investment Banks'){
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_SummaryKeyConversationswithInvestmentBanks();
        }

        else if(event.detail.row.entityType==='Asia Pacific Petroleum Conference 2022, Singapore'){
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_AsiaPacificPetroleumConference2022Singapore();
        }

        else if(event.detail.row.entityType==='Meeting Prep Research for CleanChoice CEO'){
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_MeetingPrepResearchforCleanChoiceCEO();
        }

        else if(event.detail.row.entityType==='Challenges in the renewables industry'){
            //alert(event.detail.row.entityType)
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_Challengestherenewablesindustry();
        }

        else if(event.detail.row.entityType==='Advisor Intelligence'){
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_SentureAdvisorIntelligence();
        }

        else if(event.detail.row.entityType==='Competitor Summary'){
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_SentureCompetitorSummary();
        }

        else if(event.detail.row.entityType==='M&A Synergies'){
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_SentureMnASynergies();
        }
        
        else if(event.detail.row.entityType==='Senture Analysis'){
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_PortCoIntelSenture();
        }

        else if(event.detail.row.entityType==='Expert Analysis'){
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_ExpertConsultantsSenture();
        }

        else if(event.detail.row.entityType==='Bryant Business Solutions (CIM Decline)'){
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_BryantBusinessSolutions();
        }

        else if(event.detail.row.entityType==='KAI Partners (Dropped after IOI)'){
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_KAIPartners();
        }

        else if(event.detail.row.entityType==='BDO USA (Management Meeting Decline)'){
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_BDOUSA();
        }

        else if(event.detail.row.entityType==='Trend in the Payroll'){
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_TrendthePayroll();
        }

        else if(event.detail.row.entityType==='Expert Insights'){
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_expertInsights();
        }

        else if(event.detail.row.entityType==='Rob Attended LPO Summit'){
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_RobAttendedLPOSummit();
        }

        else if(event.detail.row.entityType==='Senture'){
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: '0018a00001vkThmAAE',
                    actionName: 'view',
                },
            });
        }

        else if(event.detail.row.entityType==='Accusite Surgical'){
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: '0018a000026cSEAAA2',
                    actionName: 'view',
                },
            });
        }

        else if(event.detail.row.entityType==='One Equity Partners'){
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: '0018a00001vQfT7AAK',
                    actionName: 'view',
                },
            });
        }

        else if(event.detail.row.entityType==='Houlihan Lokey'){
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: '0018a000022hg2PAAQ',
                    actionName: 'view',
                },
            });
        }

    }
    handleViewAction(event){
        (event.detail.action.name==='viewall') 
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);
    }

    connectedCallback(){

        if (this.recordId == 'a0O8a00000iQhoTEAS' || this.recordId == 'a0O8a00000iQhjnEAC' || this.recordId == 'a0O8a00000iQipwEAC' || this.recordId == 'a0O8a00000kq8DpEAI' || this.recordId == 'a0O8a00000kq8XGEAY') {
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isTechnologyCrypto = false;

            this.isCategoriesOne = true;
            this.isCategoriesTwo = false;

            fetch(themecompanies)
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(data));
                this.companyData = this.companyDataMain.slice(0, 5);
                this.companyCount = this.companyDataMain.length;
            });

            fetch(themefinancialSponsors)
            .then((res) => res.json())
            .then((data) => {
                this.financialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                this.financialSponsorsData = this.financialSponsorsDataMain.slice(0, 5);
                this.financialSponsorsCount = this.financialSponsorsDataMain.length;
            });

            fetch(ESGInvestmentBank)
            .then((res) => res.json())
            .then((data) => {
                this.investmentBankDataMain = JSON.parse(JSON.stringify(data));
                this.investmentBankData = this.investmentBankDataMain.slice(0, 5);
                this.investmentBankCount = this.investmentBankDataMain.length;
            });
            
            fetch(advisory)
            .then((res) => res.json())
            .then((data) => {
                this.advisoryDataMain = JSON.parse(JSON.stringify(data));
                this.advisoryData = this.advisoryDataMain.slice(0, 5);
                this.advisoryCount = this.advisoryDataMain.length;
            });

            fetch(capitalRaise)
            .then((res) => res.json())
            .then((data) => {
                this.capitalRaiseDataMain = JSON.parse(JSON.stringify(data));
                this.capitalRaiseData = this.capitalRaiseDataMain.slice(0, 5);
                this.capitalRaiseCount = this.capitalRaiseDataMain.length;
            });

            fetch(sellSideDeal)
            .then((res) => res.json())
            .then((data) => {
                this.sellSideDealDataMain = JSON.parse(JSON.stringify(data));
                this.sellSideDealData = this.sellSideDealDataMain.slice(0, 5);
                this.sellSideDealCount = this.sellSideDealDataMain.length;
            });

            fetch(clips)
            .then((res) => res.json())
            .then((data) => {
                this.clipsDataMain = JSON.parse(JSON.stringify(data));
                this.clipsData = this.clipsDataMain.slice(0, 5);
                this.clipsCount = this.clipsDataMain.length;
            });

            fetch(contactTable)
            .then((res) => res.json())
            .then((data) => {
                this.contactDataMain = JSON.parse(JSON.stringify(data));
                this.contactData = this.contactDataMain.slice(0, 5);
                this.contactCount = this.contactDataMain.length;
            });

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

        else if(this.recordId=='a0O8a00000iPLI4EAO'){
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isTechnologyCrypto = false;

            this.isCategoriesOne = true;
            this.isCategoriesTwo = false;
            this.isAdvisoor = false;
            this.isIntraction = true;
            this.isInvestorForESG = true;

            this.allCategoryCount = 50;

            fetch(themecompanies)
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(data));
                this.companyData = this.companyDataMain.slice(0, 5);
                this.companyCount = this.companyDataMain.length;
            });

            fetch(themefinancialSponsors)
            .then((res) => res.json())
            .then((data) => {
                this.financialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                this.financialSponsorsData = this.financialSponsorsDataMain.slice(0, 5);
                this.financialSponsorsCount = this.financialSponsorsDataMain.length;
            });

            fetch(ESGInvestmentBank)
            .then((res) => res.json())
            .then((data) => {
                this.investmentBankDataMain = JSON.parse(JSON.stringify(data));
                this.investmentBankData = this.investmentBankDataMain.slice(0, 5);
                this.investmentBankCount = this.investmentBankDataMain.length;
            });

        
            
            fetch(advisory)
            .then((res) => res.json())
            .then((data) => {
                this.advisoryDataMain = JSON.parse(JSON.stringify(data));
                this.advisoryData = this.advisoryDataMain.slice(0, 5);
                this.advisoryCount = this.advisoryDataMain.length;
            });

            fetch(capitalRaise)
            .then((res) => res.json())
            .then((data) => {
                this.capitalRaiseDataMain = JSON.parse(JSON.stringify(data));
                this.capitalRaiseData = this.capitalRaiseDataMain.slice(0, 5);
                this.capitalRaiseCount = this.capitalRaiseDataMain.length;
            });

            fetch(sellSideDeal)
            .then((res) => res.json())
            .then((data) => {
                this.sellSideDealDataMain = JSON.parse(JSON.stringify(data));
                this.sellSideDealData = this.sellSideDealDataMain.slice(0, 5);
                this.sellSideDealCount = this.sellSideDealDataMain.length;
            });

            fetch(clips)
            .then((res) => res.json())
            .then((data) => {
                this.clipsDataMain = JSON.parse(JSON.stringify(data));
                this.clipsData = this.clipsDataMain.slice(0, 5);
                this.clipsCount = this.clipsDataMain.length;
            });

            fetch(ESGServiceProvider)
            .then((res) => res.json())
            .then((data) => {
                this.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
                this.serviceProviderData = this.serviceProviderDataMain.slice(0, 5);
                this.serviceProviderCount = this.serviceProviderDataMain.length;
            });

            fetch(ESGInvestors)
            .then((res) => res.json())
            .then((data) => {
                this.investorsDataMain = JSON.parse(JSON.stringify(data));
                this.investorsData = this.investorsDataMain.slice(0, 5);
                //this.investorCount = this.investorsDataMain.length;
                this.investorCount = 15;
            });

            fetch(contactTable)
            .then((res) => res.json())
            .then((data) => {
                this.contactDataMain = JSON.parse(JSON.stringify(data));
                this.contactData = this.contactDataMain.slice(0, 5);
                this.contactCount = this.contactDataMain.length;
            });
            
            fetch(ESGTheme) 
            .then((res) => res.json())
            .then((data) => {
                this.themeDataMain = JSON.parse(JSON.stringify(data));
                this.themeCount = this.themeDataMain.length;
                this.themeData = this.themeDataMain.slice(0, 5);
            }); 	
        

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

        else if(this.recordId=='a0O8a00000l5BIpEAM') {
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isTechnologyCrypto = false;

            this.isCategoriesOne = true;
            this.isCategoriesTwo = false;
            this.isAdvisoor = false;
            this.isIntraction = true;
            this.isInvestorForESG = true;

            this.allCategoryCount = 50;
            this.isESGEnergy=true;

            fetch(ESGEnergyCompanies)
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(data));
                this.companyData = this.companyDataMain.slice(0, 5);
                this.companyCount = this.companyDataMain.length;
            });

            fetch(themefinancialSponsors)
            .then((res) => res.json())
            .then((data) => {
                this.financialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                this.financialSponsorsData = this.financialSponsorsDataMain.slice(0, 5);
                this.financialSponsorsCount = this.financialSponsorsDataMain.length;
            });

            fetch(ESGInvestmentBank)
            .then((res) => res.json())
            .then((data) => {
                this.investmentBankDataMain = JSON.parse(JSON.stringify(data));
                this.investmentBankData = this.investmentBankDataMain.slice(0, 5);
                this.investmentBankCount = this.investmentBankDataMain.length;
            });

            fetch(advisory)
            .then((res) => res.json())
            .then((data) => {
                this.advisoryDataMain = JSON.parse(JSON.stringify(data));
                this.advisoryData = this.advisoryDataMain.slice(0, 5);
                this.advisoryCount = this.advisoryDataMain.length;
            });

            fetch(capitalRaise)
            .then((res) => res.json())
            .then((data) => {
                this.capitalRaiseDataMain = JSON.parse(JSON.stringify(data));
                this.capitalRaiseData = this.capitalRaiseDataMain.slice(0, 5);
                this.capitalRaiseCount = this.capitalRaiseDataMain.length;
            });

            fetch(sellSideDeal)
            .then((res) => res.json())
            .then((data) => {
                this.sellSideDealDataMain = JSON.parse(JSON.stringify(data));
                this.sellSideDealData = this.sellSideDealDataMain.slice(0, 5);
                this.sellSideDealCount = this.sellSideDealDataMain.length;
            });

            fetch(clips)
            .then((res) => res.json())
            .then((data) => {
                this.clipsDataMain = JSON.parse(JSON.stringify(data));
                this.clipsData = this.clipsDataMain.slice(0, 5);
                this.clipsCount = this.clipsDataMain.length;
            });

            fetch(ESGServiceProvider)
            .then((res) => res.json())
            .then((data) => {
                this.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
                this.serviceProviderData = this.serviceProviderDataMain.slice(0, 5);
                this.serviceProviderCount = this.serviceProviderDataMain.length;
            });

            fetch(ESGInvestors)
            .then((res) => res.json())
            .then((data) => {
                this.investorsDataMain = JSON.parse(JSON.stringify(data));
                this.investorsData = this.investorsDataMain.slice(0, 5);
                //this.investorCount = this.investorsDataMain.length;
                this.investorCount = 15;
            });

            fetch(contactTable)
            .then((res) => res.json())
            .then((data) => {
                this.contactDataMain = JSON.parse(JSON.stringify(data));
                this.contactData = this.contactDataMain.slice(0, 5);
                this.contactCount = this.contactDataMain.length;
            });
            
            fetch(ESGTheme) 
            .then((res) => res.json())
            .then((data) => {
                this.themeDataMain = JSON.parse(JSON.stringify(data));
                this.themeCount = this.themeDataMain.length;
                this.themeData = this.themeDataMain.slice(0, 5);
            }); 	
        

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

        else if(this.recordId=='a0O8a00000lddwAEAQ'){

            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = false;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isTechnologyCrypto = false;

            this.isCategoriesOne = true;
            this.isCategoriesTwo = false;
            this.isAdvisoor = false;
            this.isIntraction = true;
            this.isInvestorForESG = true;

            this.allCategoryCount = 50;
            this.defaultZeroCount = 0;
            this.isESGEnergy=true;
            this.isActualRecordCount = false;
            this.isDefaultCount = true;

            fetch(ESGEnergyCompanies)
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(data));
                this.companyData = this.companyDataMain.slice(0, 5);
                this.companyCount = this.companyDataMain.length;
            });

            fetch(themefinancialSponsors)
            .then((res) => res.json())
            .then((data) => {
                this.financialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                this.financialSponsorsData = this.financialSponsorsDataMain.slice(0, 5);
                this.financialSponsorsCount = this.financialSponsorsDataMain.length;
            });

            fetch(ESGInvestmentBank)
            .then((res) => res.json())
            .then((data) => {
                this.investmentBankDataMain = JSON.parse(JSON.stringify(data));
                this.investmentBankData = this.investmentBankDataMain.slice(0, 5);
                this.investmentBankCount = this.investmentBankDataMain.length;
            });

            fetch(advisory)
            .then((res) => res.json())
            .then((data) => {
                this.advisoryDataMain = JSON.parse(JSON.stringify(data));
                this.advisoryData = this.advisoryDataMain.slice(0, 5);
                this.advisoryCount = this.advisoryDataMain.length;
            });

            fetch(capitalRaise)
            .then((res) => res.json())
            .then((data) => {
                this.capitalRaiseDataMain = JSON.parse(JSON.stringify(data));
                this.capitalRaiseData = this.capitalRaiseDataMain.slice(0, 5);
                this.capitalRaiseCount = this.capitalRaiseDataMain.length;
            });

            fetch(sellSideDeal)
            .then((res) => res.json())
            .then((data) => {
                this.sellSideDealDataMain = JSON.parse(JSON.stringify(data));
                this.sellSideDealData = this.sellSideDealDataMain.slice(0, 5);
                this.sellSideDealCount = this.sellSideDealDataMain.length;
            });

            fetch(clips)
            .then((res) => res.json())
            .then((data) => {
                this.clipsDataMain = JSON.parse(JSON.stringify(data));
                this.clipsData = this.clipsDataMain.slice(0, 5);
                this.clipsCount = this.clipsDataMain.length;
            });

            fetch(ESGServiceProvider)
            .then((res) => res.json())
            .then((data) => {
                this.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
                this.serviceProviderData = this.serviceProviderDataMain.slice(0, 5);
                this.serviceProviderCount = this.serviceProviderDataMain.length;
            });

            fetch(ESGInvestors)
            .then((res) => res.json())
            .then((data) => {
                this.investorsDataMain = JSON.parse(JSON.stringify(data));
                this.investorsData = this.investorsDataMain.slice(0, 5);
                //this.investorCount = this.investorsDataMain.length;
                this.investorCount = 15;
            });

            fetch(contactTable)
            .then((res) => res.json())
            .then((data) => {
                this.contactDataMain = JSON.parse(JSON.stringify(data));
                this.contactData = this.contactDataMain.slice(0, 5);
                this.contactCount = this.contactDataMain.length;
            });
            
            fetch(ESGTheme) 
            .then((res) => res.json())
            .then((data) => {
                this.themeDataMain = JSON.parse(JSON.stringify(data));
                this.themeCount = this.themeDataMain.length;
                this.themeData = this.themeDataMain.slice(0, 5);
            }); 	
        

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

        else if(this.recordId=='a0O8a00000kwvZVEAY'){
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isTechnologyCrypto = false;

            this.isCategoriesOne = true;
            this.isCategoriesTwo = false;
            this.isAdvisoor = false;
            this.isIntraction = true;
            this.isInvestorForESG = true;

            this.allCategoryCount = 50;

            fetch(ESGEnergyThemesNew)
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(data));
                this.companyData = this.companyDataMain.slice(0, 5);
                this.companyCount = this.companyDataMain.length;
            });

            fetch(themefinancialSponsors)
            .then((res) => res.json())
            .then((data) => {
                this.financialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                this.financialSponsorsData = this.financialSponsorsDataMain.slice(0, 5);
                this.financialSponsorsCount = this.financialSponsorsDataMain.length;
            });

            fetch(ESGInvestmentBank)
            .then((res) => res.json())
            .then((data) => {
                this.investmentBankDataMain = JSON.parse(JSON.stringify(data));
                this.investmentBankData = this.investmentBankDataMain.slice(0, 5);
                this.investmentBankCount = this.investmentBankDataMain.length;
            });

        
            
            fetch(advisory)
            .then((res) => res.json())
            .then((data) => {
                this.advisoryDataMain = JSON.parse(JSON.stringify(data));
                this.advisoryData = this.advisoryDataMain.slice(0, 5);
                this.advisoryCount = this.advisoryDataMain.length;
            });

            fetch(capitalRaise)
            .then((res) => res.json())
            .then((data) => {
                this.capitalRaiseDataMain = JSON.parse(JSON.stringify(data));
                this.capitalRaiseData = this.capitalRaiseDataMain.slice(0, 5);
                this.capitalRaiseCount = this.capitalRaiseDataMain.length;
            });

            fetch(sellSideDeal)
            .then((res) => res.json())
            .then((data) => {
                this.sellSideDealDataMain = JSON.parse(JSON.stringify(data));
                this.sellSideDealData = this.sellSideDealDataMain.slice(0, 5);
                this.sellSideDealCount = this.sellSideDealDataMain.length;
            });

            fetch(clips)
            .then((res) => res.json())
            .then((data) => {
                this.clipsDataMain = JSON.parse(JSON.stringify(data));
                this.clipsData = this.clipsDataMain.slice(0, 5);
                this.clipsCount = this.clipsDataMain.length;
            });

            fetch(ESGServiceProvider)
            .then((res) => res.json())
            .then((data) => {
                this.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
                this.serviceProviderData = this.serviceProviderDataMain.slice(0, 5);
                this.serviceProviderCount = this.serviceProviderDataMain.length;
            });

            fetch(ESGInvestors)
            .then((res) => res.json())
            .then((data) => {
                this.investorsDataMain = JSON.parse(JSON.stringify(data));
                this.investorsData = this.investorsDataMain.slice(0, 5);
                //this.investorCount = this.investorsDataMain.length;
                this.investorCount = 15;
            });

            fetch(contactTable)
            .then((res) => res.json())
            .then((data) => {
                this.contactDataMain = JSON.parse(JSON.stringify(data));
                this.contactData = this.contactDataMain.slice(0, 5);
                this.contactCount = this.contactDataMain.length;
            });
            
            fetch(ESGTheme) 
            .then((res) => res.json())
            .then((data) => {
                this.themeDataMain = JSON.parse(JSON.stringify(data));
                this.themeCount = this.themeDataMain.length;
                this.themeData = this.themeDataMain.slice(0, 5);
            }); 	
        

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

        else if(this.recordId=='a0O8a00000kqGH1EAM'){
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isTechnologyCrypto = false;

            this.isCategoriesOne = true;
            this.isCategoriesTwo = false;
            this.isAdvisoor = false;
            this.isIntraction = true;

            this.allCategoryCount = 36;

            fetch(SentureELCompany)
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(data));
                this.companyData = this.companyDataMain.slice(0, 5);
                this.companyCount = this.companyDataMain.length;
            });

            fetch(SentureFinancialSponsors)
            .then((res) => res.json())
            .then((data) => {
                this.financialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                this.financialSponsorsData = this.financialSponsorsDataMain.slice(0, 5);
                this.financialSponsorsCount = this.financialSponsorsDataMain.length;
            });

            fetch(ESGInvestmentBank)
            .then((res) => res.json())
            .then((data) => {
                this.investmentBankDataMain = JSON.parse(JSON.stringify(data));
                this.investmentBankData = this.investmentBankDataMain.slice(0, 5);
                this.investmentBankCount = this.investmentBankDataMain.length;
            });

            fetch(SentureServiceProvider) 
                .then((res) => res.json())
                .then((data) => {
                    this.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
                    this.serviceProviderCount = this.serviceProviderDataMain.length;
                    this.serviceProviderData = this.serviceProviderDataMain.slice(0, 5);
                });

        
            
            fetch(advisory)
            .then((res) => res.json())
            .then((data) => {
                this.advisoryDataMain = JSON.parse(JSON.stringify(data));
                this.advisoryData = this.advisoryDataMain.slice(0, 5);
                this.advisoryCount = this.advisoryDataMain.length;
            });

            fetch(capitalRaise)
            .then((res) => res.json())
            .then((data) => {
                this.capitalRaiseDataMain = JSON.parse(JSON.stringify(data));
                this.capitalRaiseData = this.capitalRaiseDataMain.slice(0, 5);
                this.capitalRaiseCount = this.capitalRaiseDataMain.length;
            });

            fetch(sellSideDeal)
            .then((res) => res.json())
            .then((data) => {
                this.sellSideDealDataMain = JSON.parse(JSON.stringify(data));
                this.sellSideDealData = this.sellSideDealDataMain.slice(0, 5);
                this.sellSideDealCount = this.sellSideDealDataMain.length;
            });

            fetch(SentureELclips)
            .then((res) => res.json())
            .then((data) => {
                this.clipsDataMain = JSON.parse(JSON.stringify(data));
                this.clipsData = this.clipsDataMain.slice(0, 5);
                this.clipsCount = this.clipsDataMain.length;
            });

            fetch(SentureContactTable)
            .then((res) => res.json())
            .then((data) => {
                this.contactDataMain = JSON.parse(JSON.stringify(data));
                this.contactData = this.contactDataMain.slice(0, 5);
                this.contactCount = this.contactDataMain.length;
            });

            fetch(SentureELGTheme) 
            .then((res) => res.json())
            .then((data) => {
                this.themeDataMain = JSON.parse(JSON.stringify(data));
                this.themeCount = this.themeDataMain.length;
                this.themeData = this.themeDataMain.slice(0, 5);
            });
        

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

        else if(this.recordId=='a0O8a00000krjzCEAQ'){
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isTechnologyCrypto = false;

            this.isCategoriesOne = true;
            this.isCategoriesTwo = false;
            this.isAdvisoor = false;
            this.isIntraction = true;

            this.allCategoryCount = 63;

            fetch(DealSizeAllCompany)
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(data));
                this.companyData = this.companyDataMain.slice(0, 5);
                this.companyCount = this.companyDataMain.length;
            });

            fetch(PayRollFinancialSponsors)
            .then((res) => res.json())
            .then((data) => {
                this.financialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                this.financialSponsorsData = this.financialSponsorsDataMain.slice(0, 5);
                this.financialSponsorsCount = this.financialSponsorsDataMain.length;
            });

            fetch(PayrollInvestmentBank)
            .then((res) => res.json())
            .then((data) => {
                this.investmentBankDataMain = JSON.parse(JSON.stringify(data));
                this.investmentBankData = this.investmentBankDataMain.slice(0, 5);
                this.investmentBankCount = this.investmentBankDataMain.length;
            });

            fetch(PayRollSeviceProvider) 
            .then((res) => res.json())
            .then((data) => {
                this.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
                this.serviceProviderCount = this.serviceProviderDataMain.length;
                this.serviceProviderData = this.serviceProviderDataMain.slice(0, 5);
            });        
            
            fetch(advisory)
            .then((res) => res.json())
            .then((data) => {
                this.advisoryDataMain = JSON.parse(JSON.stringify(data));
                this.advisoryData = this.advisoryDataMain.slice(0, 5);
                this.advisoryCount = this.advisoryDataMain.length;
            });

            fetch(capitalRaise)
            .then((res) => res.json())
            .then((data) => {
                this.capitalRaiseDataMain = JSON.parse(JSON.stringify(data));
                this.capitalRaiseData = this.capitalRaiseDataMain.slice(0, 5);
                this.capitalRaiseCount = this.capitalRaiseDataMain.length;
            });

            fetch(sellSideDeal)
            .then((res) => res.json())
            .then((data) => {
                this.sellSideDealDataMain = JSON.parse(JSON.stringify(data));
                this.sellSideDealData = this.sellSideDealDataMain.slice(0, 5);
                this.sellSideDealCount = this.sellSideDealDataMain.length;
            });

            fetch(PayrollBenefitDealAllClips)
            .then((res) => res.json())
            .then((data) => {
                this.clipsDataMain = JSON.parse(JSON.stringify(data));
                this.clipsData = this.clipsDataMain.slice(0, 5);
                this.clipsCount = this.clipsDataMain.length;
            });

            fetch(DealSizeAllContacts)
            .then((res) => res.json())
            .then((data) => {
                this.contactDataMain = JSON.parse(JSON.stringify(data));
                this.contactData = this.contactDataMain.slice(0, 5);
                this.contactCount = this.contactDataMain.length;
            });

            fetch(PayRollTheme) 
            .then((res) => res.json())
            .then((data) => {
                this.themeDataMain = JSON.parse(JSON.stringify(data));
                this.themeCount = this.themeDataMain.length;
                this.themeData = this.themeDataMain.slice(0, 5);
            });
        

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

        else if(this.recordId=='a0O8a00000jnK3JEAU'){
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isTechnologyCrypto = false;

            this.isCategoriesOne = false;
            this.isCategoriesTwo = true;

            fetch(cryptoCompanies)
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(data));
                this.companyData = this.companyDataMain.slice(0, 5);
                this.companyCount = this.companyDataMain.length;
            });

            fetch(cryptofinancialSponsors)
            .then((res) => res.json())
            .then((data) => {
                this.financialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                this.financialSponsorsData = this.financialSponsorsDataMain.slice(0, 5);
                this.financialSponsorsCount = this.financialSponsorsDataMain.length;
            });

            fetch(cryptostrategicsCorporates)
            .then((res) => res.json())
            .then((data) => {
                this.strategicsCorporatesDataMain = JSON.parse(JSON.stringify(data));
                this.strategicsCorporatesData = this.strategicsCorporatesDataMain.slice(0, 5);
                this.strategicsCorporatesCount = this.strategicsCorporatesDataMain.length;
            });

            this.contactCount = "0";
            this.advisoryCount = "0";
            this.capitalRaiseCount = "0";
            this.clipsCount = "0";
            this.sellSideDealCount = "0";
           
        }       

    } 

    data_Capital=[];
    CapitalDataMain=[];
    data_Advisory=[]; 
    AdvisoryDataMain=[];
    data_Clips=[];
    

    companyColumns= [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'button',hideDefaultActions: true,initialWidth:180, cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button', initialWidth:150, hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        //{ label: 'Description', fieldName: 'descriptionType', type: 'text',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'descriptionType',},variant:'base' , tooltip: {fieldName: 'descriptionType'}}},
        // { label: 'Entity Type', fieldName: 'entityTypeUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'entityType1',},variant:'base' , tooltip: {fieldName: 'entityType1'}}},
        //{ label: 'Last Interaction Date', fieldName: 'lastInteractionDateUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'lastInteractionDate',},variant:'base' ,name:'lastInteractionDate', tooltip: {fieldName: 'lastInteractionDate'}}},
        { label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'button',hideDefaultActions: true, initialWidth:620, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}}, 
        //{ label: 'Added To Theme On', fieldName: 'addedToThemeOnUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addedToThemeOn',},variant:'base' , tooltip: {fieldName: 'addedToThemeOn'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},              
    ];
   
    column_serviceProvidor = [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true, initialWidth:180,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button',hideDefaultActions: true,  initialWidth:150, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        //{ label: 'Description', fieldName: 'descriptionUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'descriptionType',},variant:'base' , tooltip: {fieldName: 'descriptionType'}}},
        //{ label: 'Entity Type', fieldName: 'entityTypeUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'entityType1',},variant:'base' , tooltip: {fieldName: 'entityType1'}}},
        //{ label: 'Last Interaction Date', fieldName: 'lastInteractionDateUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'lastInteractionDate',},variant:'base' ,name:'lastInteractionDate', tooltip: {fieldName: 'lastInteractionDate'}}},
        { label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'button',hideDefaultActions: true,  initialWidth:615, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}}, 
        //{ label: 'Added To Theme On', fieldName: 'addedToThemeOnUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addedToThemeOn',},variant:'base' , tooltip: {fieldName: 'addedToThemeOn'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},              
    ];

    column_investors = [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true, initialWidth:180,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button',hideDefaultActions: true,  initialWidth:150, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        { label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'button',hideDefaultActions: true,  initialWidth:615, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}}, 
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},              
    ];

    columnsthemes= [
        { label: 'Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true, initialWidth: 1000,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        //{ label: 'Description', fieldName: 'descriptionUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'descriptionType',},variant:'base' , tooltip: {fieldName: 'descriptionType'}}},
        //{ label: 'Entity Type', fieldName: 'entityTypeUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'entityType1',},variant:'base' , tooltip: {fieldName: 'entityType1'}}},
        //{ label: 'Last Interaction Date', fieldName: 'lastInteractionDateUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'lastInteractionDate',},variant:'base' ,name:'lastInteractionDate', tooltip: {fieldName: 'lastInteractionDate'}}},
        //{ label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}}, 
        //{ label: 'Added To Theme On', fieldName: 'addedToThemeOnUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addedToThemeOn',},variant:'base' , tooltip: {fieldName: 'addedToThemeOn'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},              
    ]; 

    columns_FinancialSponsors = [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'button',hideDefaultActions: true,initialWidth:180, cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', variant:'base', tooltip: {fieldName: 'entityType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button', initialWidth:150, hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        { label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'button',hideDefaultActions: true, initialWidth:620, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}}, 
         {label: 'Log Notes',type: 'button', hideDefaultActions: true, cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},              
    ];

    columns_investmentBank = [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'button',hideDefaultActions: true,initialWidth:180, cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', variant:'base', tooltip: {fieldName: 'entityType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button', initialWidth:150, hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        { label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'button',hideDefaultActions: true, initialWidth:620, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}}, 
         {label: 'Log Notes',type: 'button', hideDefaultActions: true, cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},                          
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
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        //{ label: 'Description', fieldName: 'descriptionUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'descriptionType',},variant:'base' , tooltip: {fieldName: 'descriptionType'}}},
        //{ label: 'Last Interaction Date', fieldName: 'lastInteractionDateUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'lastInteractionDateType',},variant:'base' ,name:'lastInteractionDateType', tooltip: {fieldName: 'lastInteractionDateType'}}},
        { label: 'Interaction  Notes', fieldName: 'InteractionNoteUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'InteractionNoteType',},variant:'base' ,name:'InteractionNoteType', tooltip: {fieldName: 'InteractionNoteType'}}},
        //{ label: 'Added To Theme On', fieldName: 'addedThemeOnUrl', type: 'url',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addedThemeOnType',},variant:'base' , tooltip: {fieldName: 'F'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},                
    ];

   

    columns_StrategicsCorporates = [
        { label: 'Contact Name', hideDefaultActions: true,fieldName: 'entityTypeUrl', type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},

        { label: 'Firm Name', fieldName: 'firmNameUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},

        { label: 'Description', fieldName: 'descriptionType', type: 'text',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'descriptionType',},variant:'base' , tooltip: {fieldName: 'descriptionType'}}},

        { label: 'Last Interaction Date', fieldName: 'lastInteractionDateUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'lastInteractionDateType',},variant:'base' ,name:'lastInteractionDateType', tooltip: {fieldName: 'lastInteractionDateType'}}},

        { label: 'Interaction  Notes', fieldName: 'InteractionNoteUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'InteractionNoteType',},variant:'base' ,name:'InteractionNoteType', tooltip: {fieldName: 'InteractionNoteType'}}},

        { label: 'Added To Theme On', fieldName: 'addedToThemeOnType', type: 'url',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addedToThemeOnType',},variant:'base' , tooltip: {fieldName: 'addedToThemeOnType'}}},
         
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
        { label: 'Deal Name', fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'button',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_parent', variant:'base', tooltip: {fieldName: 'entityType'}}},

        { label: 'Client', fieldName: 'firmNameUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},

        { label: 'Stage', fieldName: 'stage',hideDefaultActions: true, type: 'text',sortable: false,},

        { label: 'Deal Description', fieldName: 'description', type: 'text',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'description',},variant:'base' , tooltip: {fieldName: 'description'}}},
        // { label: 'Comments', fieldName: 'description',hideDefaultActions: true, type: 'text'}, 

        // { label: 'Date Received', fieldName: 'interactiondateURL', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' ,tooltip: {fieldName: 'interactiondateType'}}},

        { label: 'Added To Theme On', fieldName: 'interactiondateURL', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' , tooltip: {fieldName: 'interactiondateType'}}},
        

        { label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}}    
    ];

    columns_Clips  = [
        { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
        //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
        { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
        { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
        //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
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
        .text-black button.slds-button{
            color: inherit !important;
            white-space: nowrap;
            text-overflow: ellipsis;
            max-width: 100%;
            display: block;
            overflow: hidden;
            border: none;
        }
        .power-btn button.slds-button{
            white-space: nowrap !important;
            text-overflow: ellipsis !important;
            max-width: 100% !important;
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