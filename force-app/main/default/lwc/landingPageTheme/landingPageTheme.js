import { LightningElement, api, track, wire } from 'lwc';
import { NavigationMixin, CurrentPageReference } from 'lightning/navigation';
import ESGAllIntermediary from '@salesforce/resourceUrl/ESGAllIntermediary';
import ESGAllDeals from '@salesforce/resourceUrl/ESGAllDeals';
import DealSizeAllIntermediary from '@salesforce/resourceUrl/DealSizeAllIntermediary';
import DealSizeAllCompany from '@salesforce/resourceUrl/DealSizeAllCompany';
import DealSizeAllDeals from '@salesforce/resourceUrl/DealSizeAllDeals';
import DealSizeAllContacts from '@salesforce/resourceUrl/DealSizeAllContacts';
import EOSentureAllIntermediary from '@salesforce/resourceUrl/EOSentureAllIntermediary';
import EOSentureGAllContacts from '@salesforce/resourceUrl/EOSentureGAllContacts';
import EOSentureAllCompany from '@salesforce/resourceUrl/EOSentureAllCompany';
import ESGSentureEarlyLookClip from '@salesforce/resourceUrl/ESGSentureEarlyLookClip';
import ESGAllClips from '@salesforce/resourceUrl/ESGAllClips';
import ESGAllCompany from '@salesforce/resourceUrl/ESGAllCompany';
import ESGAllContacts from '@salesforce/resourceUrl/ESGAllContacts';
import PayrollBenefitDealAllClips from '@salesforce/resourceUrl/PayrollBenefitDealAllClips';
import SentureELCompany from '@salesforce/resourceUrl/SentureELCompany';
import SentureFinancialSponsors from '@salesforce/resourceUrl/SentureFinancialSponsors';
import SentureELGTheme from '@salesforce/resourceUrl/SentureELGTheme';
import PayRollSeviceProvider from '@salesforce/resourceUrl/PayRollSeviceProvider';
import ESGAllFinancialSponsors from '@salesforce/resourceUrl/ESGAllFinancialSponsors';
import PayRollFinancialSponsors from '@salesforce/resourceUrl/PayRollFinancialSponsors';
import ESGServiceProvider from '@salesforce/resourceUrl/ESGServiceProvider';
import SentureServiceProvider from '@salesforce/resourceUrl/SentureServiceProvider';
import PayRollTheme from '@salesforce/resourceUrl/PayRollTheme';
import ESGTheme from '@salesforce/resourceUrl/ESGTheme';
import PayrollBenefitAllIntermediary from '@salesforce/resourceUrl/PayrollBenefitAllIntermediary';
import ESGEnergyNewAllIntermediary from '@salesforce/resourceUrl/ESGEnergyNewAllIntermediary';
import ESGEnergyNewAllCompanies from '@salesforce/resourceUrl/ESGEnergyNewAllCompanies';
import ESGEnergyNewAllDeals from '@salesforce/resourceUrl/ESGEnergyNewAllDeals';
import ESGEnergyCompanies from '@salesforce/resourceUrl/ESGEnergyCompanies';
import TechEnabledSCOAllClips from '@salesforce/resourceUrl/TechEnabledSCOAllClips';
import TechEnabledSCOAllCompanies from '@salesforce/resourceUrl/TechEnabledSCOAllCompanies';
import CDIOClip from '@salesforce/resourceUrl/CDIOClip';
import CDIOCompany from '@salesforce/resourceUrl/CDIOCompany';
import CDIOIntermediary from '@salesforce/resourceUrl/CDIOIntermediary';
import CDIOServiceProvider from '@salesforce/resourceUrl/CDIOServiceProvider';
import CDIOAllContacts from '@salesforce/resourceUrl/CDIOAllContacts';
import OTTContact from '@salesforce/resourceUrl/OTTContact';
import OTTDeals from '@salesforce/resourceUrl/OTTDeals';
import RIAAllClips from '@salesforce/resourceUrl/RIAAllClips';
import RIADeals from '@salesforce/resourceUrl/RIADeals';
import PTAllClips from '@salesforce/resourceUrl/PTAllClips';
import PTAllCompanies from '@salesforce/resourceUrl/PTAllCompanies';
import PTAllIntermediary from '@salesforce/resourceUrl/PTAllIntermediary';
import PTAAllPrivateEquity from '@salesforce/resourceUrl/PTAAllPrivateEquity';
import PTServiceProvider from '@salesforce/resourceUrl/PTServiceProvider';
import PTAllContacts from '@salesforce/resourceUrl/PTAllContacts';
import PTNewAllDeals from '@salesforce/resourceUrl/PTNewAllDeals';
import HIF1AllClips from '@salesforce/resourceUrl/HIF1AllClips';
import HIF1NewAllCompanies from '@salesforce/resourceUrl/HIF1NewAllCompanies';
import HIF1AllIntermediary from '@salesforce/resourceUrl/HIF1AllIntermediary';
import HFI1FinancialSponsors from '@salesforce/resourceUrl/HFI1FinancialSponsors';
import HIF1ServiceProvider from '@salesforce/resourceUrl/HIF1ServiceProvider';
import HIF1Contacts from '@salesforce/resourceUrl/HIF1Contacts';
import HFI2AllClips from '@salesforce/resourceUrl/HFI2AllClips';
import HIF3AllCompanies from '@salesforce/resourceUrl/HIF3AllCompanies';



export default class LandingPageTheme extends NavigationMixin(LightningElement) {
   
   @api recordId;
   @api compThemeCls;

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
    isFinancialSponsors=false;
    isDataTableServiceProvider = false;
    showModalTest = false;
    isESGEnergy = false;
    isIntractionCard = false;
    themeCatagores = true;
    @api nvtrKaPage = false;
        
    resultText='Advisor';
    @track refreshCheck = false;

    @track companyData = [];
    @track companyDataMain = [];
    @track data_Intermediatory = [];
    @track data_Intermediatorymain = [];
    @track data_contact = [];
    @track contactDataMain = [];
    @track data_funds = [];
    @track fundDataMain = [];
    @track data_deal = [];
    @track dealDataMain = [];
    @track data_Clips = [];
    @track maindataClips = [];
    @track companiesData = [];
    @track companiesDatamain = [];
    @track clipDataMain = [];
    @track clipData = [];
    @track FinancialSponsorsDataMain = [];
    @track FinancialSponsorsData = [];
    @track themeDataMain = [];
    @track themeData = [];
    @track serviceProviderDataMain = [];
    @track serviceProviderData = [];
    @track FinancialSponsorsDataMain = [];
    @track FinancialSponsorsData = [];
    @track serviceProviderDataMain = [];
    @track serviceProviderData = [];

    topFunction(){
        const scrollOptions = {
            left: 0,
            top: 780,
            behavior: 'smooth'
        }
        setTimeout(()=>{
            window.scrollTo(scrollOptions);
        },100)
        
    }

    @wire(CurrentPageReference)
    getStateParameters(currentPageReference) {
        if(currentPageReference && currentPageReference.state.c__nvtrKaPage===true){
            this.topFunction();
        }
    }
    addThemeRecordPop(event){
        this.compThemeCls = event.currentTarget.dataset.id;
        const objChild = this.template.querySelector('c-add-Record-To-Theme');
        objChild.openModal(this.recordId,this.compThemeCls);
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
        this.isFinancialSponsors = false;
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
        this.isFinancialSponsors = false;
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
        this.isFinancialSponsors = false;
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
        this.isFinancialSponsors = false;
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
        this.isFinancialSponsors = false;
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
        this.isFinancialSponsors = false;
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
        this.isFinancialSponsors = false;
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
        this.isFinancialSponsors = false;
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
        this.isFinancialSponsors = false;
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
        this.isFinancialSponsors = false;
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
        this.isFinancialSponsors = false;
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
        this.isFinancialSponsors = false;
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
        this.isFinancialSponsors = false;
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
        this.isFinancialSponsors = false;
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
        this.isFinancialSponsors = false;
        this.isDataTableServiceProvider = false;

        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }


    onFinancialSponsorsClick(){
        const element = this.template.querySelector('[data-id="FinancialSponsors_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.resultText='Financial Sponsors';
        this.isDataTableFilesClick = false;
        this.isFinancialSponsors = true;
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
        if(event.detail.action.name==='interactionnameType') {
            const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
            objChild.openModal();
        }
        else if(event.detail.action.name==='lognote'){
            const objChild = this.template.querySelector('c-view-call-popup');
            objChild.openModal();
        }

        else if(event.detail.row.entityType==='Key Players to Meet at HealthTech Investor Forum'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel-2-Slide');
            objChild.openModal_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Regulatory Insights for HealthTech Investments'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel-2-Slide');
            objChild.openModal_clip(event.detail.row.rowID);
        }


        else if(event.detail.row.entityType==='Key trends in gene therapy market'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='New acquisition targets identified'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Emerging regulations impacting biotech'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Potential co-investment opportunities'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Strategic insights on competitive landscape'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Renewables Q&A'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Summary of Key Conversations with Investment Banks'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Asia Pacific Petroleum Conference 2022, Singapore'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Meeting Prep Research for CleanChoice CEO'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Renewables Expert Insights'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Insights on Emerging HealthTech Leaders'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='New Regulatory Considerations in Gene Therapy'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Challenges in the renewables industry'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Bryant Business Solutions (CIM Decline)'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }
        
        else if(event.detail.row.entityType==='BDO USA (Management Meeting Decline)'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='KAI Partners (Dropped after IOI)'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Trend in the Payroll'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Expert Insights'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Rob Attended LPO Summit'){
            const objChild = this.template.querySelector('c-clip-View-Pop');
            objChild.openModal_RobAttendedLPOSummit();
        }

        else if(event.detail.row.entityType==='Advisor Intelligence'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Competitor Summary'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='M&A Synergies'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }
        
        else if(event.detail.row.entityType==='Senture Analysis'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Expert Analysis'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Finance Review'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(this.recordId);
        }

        else if(event.detail.row.entityType==='Legal feedback'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(this.recordId);
        }

        else if(event.detail.row.entityType==='Operations'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(this.recordId);
        }

        else if(event.detail.row.entityType==='IT'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(this.recordId);
        }

        else if(event.detail.row.entityType==='HR'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(this.recordId);
        }


        else if(event.detail.row.entityType==='Deloitte'){
            const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
            objChild.openModalDeloitte();
        }

        else if(event.detail.row.entityType==='Buyout Update'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Emerging Tech Fund'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Investor Insights'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='US Report'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Blockchain Fund'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(event.detail.row.rowID);
        }

    }
    handleViewAction(event){
        (event.detail.action.name==='viewall') 
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);
    }

    connectedCallback(){

        if (this.recordId == 'a0p8c000006BHWyAAO' || this.recordId == 'a0p8c000006BHX0AAO' || this.recordId == 'a0p8c000006BHWzAAO') {
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isAdvisorTable = true;
            this.isIntractionTiles = false;

            fetch(ESGAllIntermediary) 
                .then((res) => res.json())
                .then((data) => {
                    this.data_Intermediatorymain = JSON.parse(JSON.stringify(data));
                    this.intermediayCount = this.data_Intermediatorymain.length;
                    this.data_Intermediatory = this.data_Intermediatorymain.slice(0, 5);
                });            
                
            fetch(ESGAllDeals) 
                .then((res) => res.json())
                .then((data) => {
                    this.dealDataMain = JSON.parse(JSON.stringify(data));
                    this.dealCount = this.dealDataMain.length;
                    this.data_deal = this.dealDataMain.slice(0, 5);
                });            
            
            
        
            this.columns_Clips = [
                { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
                { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
            ];

        } 

        

        // else if(this.recordId == 'a0p8c000007sgM2AAI'){
        //     this.isThemePopup = true;
        //     this.isThemePopupforAll = false;
        // }

        else if(this.recordId == 'a0p8c000007rmmsAAA' || this.recordId == 'a0p8c00000COVh8AAH'){
            
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isAdvisorTable = true;
            this.isIntractionTiles = false;
            this.isESGEnergy = false;

            

            if(this.nvtrKaPage){
                //let myScrollDiv = this.template.querySelector(".clsScrollClass");
                //alert(myScrollDiv);
            }

            fetch(ESGAllIntermediary) 
                .then((res) => res.json())
                .then((data) => {
                    this.data_Intermediatorymain = JSON.parse(JSON.stringify(data));
                    this.intermediayCount = this.data_Intermediatorymain.length;
                    this.data_Intermediatory = this.data_Intermediatorymain.slice(0, 5);
                });            
                
            fetch(ESGAllDeals) 
                .then((res) => res.json())
                .then((data) => {
                    this.dealDataMain = JSON.parse(JSON.stringify(data));
                    this.dealCount = this.dealDataMain.length;
                    this.data_deal = this.dealDataMain.slice(0, 5);
                }); 

            fetch(ESGAllCompany) 
                .then((res) => res.json())
                .then((data) => {
                    this.companyDataMain = JSON.parse(JSON.stringify(data));
                    this.companyCount = this.companyDataMain.length;
                    this.companyData = this.companyDataMain.slice(0, 5);
                }); 
                
            fetch(ESGAllFinancialSponsors) 
                .then((res) => res.json())
                .then((data) => {
                    this.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                    this.FinancialSponsorCount = this.FinancialSponsorsDataMain.length;
                    this.FinancialSponsorsData = this.FinancialSponsorsDataMain.slice(0, 5);
                });   
                
            fetch(ESGServiceProvider) 
                .then((res) => res.json())
                .then((data) => {
                    this.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
                    this.serviceProviderCount = this.serviceProviderDataMain.length;
                    this.serviceProviderData = this.serviceProviderDataMain.slice(0, 5);
                });       

            fetch(ESGAllClips) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipCount = this.clipDataMain.length;
                    this.clipData = this.clipDataMain.slice(0, 5);
                }); 

            fetch(ESGAllContacts) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 

            fetch(ESGTheme) 
                .then((res) => res.json())
                .then((data) => {
                    this.themeDataMain = JSON.parse(JSON.stringify(data));
                    this.themeCount = this.themeDataMain.length;
                    this.themeData = this.themeDataMain.slice(0, 5);
                }); 

            
        
            this.columns_Clips = [
                { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
                { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
                 
                { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
            ];
                
        }

        

        else if(this.recordId == 'a0p8c000007se6OAAQ' || this.recordId == 'a0p8c00000B7CcYAAV'){
            
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isAdvisorTable = true;
            this.isIntractionTiles = false;
            this.isESGEnergy = false;

            fetch(ESGEnergyNewAllIntermediary) 
                .then((res) => res.json())
                .then((data) => {
                    this.data_Intermediatorymain = JSON.parse(JSON.stringify(data));
                    this.intermediayCount = this.data_Intermediatorymain.length;
                    this.data_Intermediatory = this.data_Intermediatorymain.slice(0, 5);
                });            
                
            fetch(ESGEnergyNewAllDeals) 
                .then((res) => res.json())
                .then((data) => {
                    this.dealDataMain = JSON.parse(JSON.stringify(data));
                    this.dealCount = this.dealDataMain.length;
                    this.data_deal = this.dealDataMain.slice(0, 5);
                }); 

            fetch(ESGEnergyNewAllCompanies) 
                .then((res) => res.json())
                .then((data) => {
                    this.companyDataMain = JSON.parse(JSON.stringify(data));
                    this.companyCount = this.companyDataMain.length;
                    this.companyData = this.companyDataMain.slice(0, 5);
                }); 
                
            fetch(ESGAllFinancialSponsors) 
                .then((res) => res.json())
                .then((data) => {
                    this.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                    this.FinancialSponsorCount = this.FinancialSponsorsDataMain.length;
                    this.FinancialSponsorsData = this.FinancialSponsorsDataMain.slice(0, 5);
                });   
                
            fetch(ESGServiceProvider) 
                .then((res) => res.json())
                .then((data) => {
                    this.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
                    this.serviceProviderCount = this.serviceProviderDataMain.length;
                    this.serviceProviderData = this.serviceProviderDataMain.slice(0, 5);
                });       

            fetch(ESGAllClips) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipCount = this.clipDataMain.length;
                    this.clipData = this.clipDataMain.slice(0, 5);
                }); 

            fetch(ESGAllContacts) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 

            fetch(ESGTheme) 
                .then((res) => res.json())
                .then((data) => {
                    this.themeDataMain = JSON.parse(JSON.stringify(data));
                    this.themeCount = this.themeDataMain.length;
                    this.themeData = this.themeDataMain.slice(0, 5);
                }); 

            
        
            this.columns_Clips = [
                { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
                { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
                 
                { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
            ];
                
        }

        else if(this.recordId=='a0p8c00000Bd96VAAR'){
            
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isAdvisorTable = false;
            this.isIntractionCard = true;
            this.isIntractionTiles = false;
            this.isESGEnergy = false;

            fetch(ESGEnergyNewAllIntermediary) 
                .then((res) => res.json())
                .then((data) => {
                    this.data_Intermediatorymain = JSON.parse(JSON.stringify(data));
                    this.intermediayCount = this.data_Intermediatorymain.length;
                    this.data_Intermediatory = this.data_Intermediatorymain.slice(0, 5);
                });            
                
            fetch(ESGEnergyNewAllDeals) 
                .then((res) => res.json())
                .then((data) => {
                    this.dealDataMain = JSON.parse(JSON.stringify(data));
                    this.dealCount = this.dealDataMain.length;
                    this.data_deal = this.dealDataMain.slice(0, 5);
                }); 

            fetch(ESGEnergyNewAllCompanies) 
                .then((res) => res.json())
                .then((data) => {
                    this.companyDataMain = JSON.parse(JSON.stringify(data));
                    this.companyCount = this.companyDataMain.length;
                    this.companyData = this.companyDataMain.slice(0, 5);
                }); 
                
            fetch(ESGAllFinancialSponsors) 
                .then((res) => res.json())
                .then((data) => {
                    this.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                    this.FinancialSponsorCount = this.FinancialSponsorsDataMain.length;
                    this.FinancialSponsorsData = this.FinancialSponsorsDataMain.slice(0, 5);
                });   
                
            fetch(ESGServiceProvider) 
                .then((res) => res.json())
                .then((data) => {
                    this.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
                    this.serviceProviderCount = this.serviceProviderDataMain.length;
                    this.serviceProviderData = this.serviceProviderDataMain.slice(0, 5);
                });       

            fetch(HFI2AllClips) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipCount = this.clipDataMain.length;
                    this.clipData = this.clipDataMain.slice(0, 5);
                }); 

            fetch(ESGAllContacts) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 

            fetch(ESGTheme) 
                .then((res) => res.json())
                .then((data) => {
                    this.themeDataMain = JSON.parse(JSON.stringify(data));
                    this.themeCount = this.themeDataMain.length;
                    this.themeData = this.themeDataMain.slice(0, 5);
                }); 

            
        
            this.columns_Clips = [
                { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
                { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
                 
                { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
            ];
                
        }

        else if(this.recordId=='a0p8c00000Bd96eAAB'){
            
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isAdvisorTable = false;
            this.isIntractionCard = true;
            this.isIntractionTiles = false;
            this.isESGEnergy = false;

            fetch(ESGEnergyNewAllIntermediary) 
                .then((res) => res.json())
                .then((data) => {
                    this.data_Intermediatorymain = JSON.parse(JSON.stringify(data));
                    this.intermediayCount = this.data_Intermediatorymain.length;
                    this.data_Intermediatory = this.data_Intermediatorymain.slice(0, 5);
                });            
                
            fetch(ESGEnergyNewAllDeals) 
                .then((res) => res.json())
                .then((data) => {
                    this.dealDataMain = JSON.parse(JSON.stringify(data));
                    this.dealCount = this.dealDataMain.length;
                    this.data_deal = this.dealDataMain.slice(0, 5);
                }); 

            fetch(HIF3AllCompanies) 
                .then((res) => res.json())
                .then((data) => {
                    this.companyDataMain = JSON.parse(JSON.stringify(data));
                    this.companyCount = this.companyDataMain.length;
                    this.companyData = this.companyDataMain.slice(0, 5);
                }); 
                
            fetch(ESGAllFinancialSponsors) 
                .then((res) => res.json())
                .then((data) => {
                    this.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                    this.FinancialSponsorCount = this.FinancialSponsorsDataMain.length;
                    this.FinancialSponsorsData = this.FinancialSponsorsDataMain.slice(0, 5);
                });   
                
            fetch(ESGServiceProvider) 
                .then((res) => res.json())
                .then((data) => {
                    this.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
                    this.serviceProviderCount = this.serviceProviderDataMain.length;
                    this.serviceProviderData = this.serviceProviderDataMain.slice(0, 5);
                });       

            fetch(HFI2AllClips) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipCount = this.clipDataMain.length;
                    this.clipData = this.clipDataMain.slice(0, 5);
                }); 

            fetch(ESGAllContacts) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 

            fetch(ESGTheme) 
                .then((res) => res.json())
                .then((data) => {
                    this.themeDataMain = JSON.parse(JSON.stringify(data));
                    this.themeCount = this.themeDataMain.length;
                    this.themeData = this.themeDataMain.slice(0, 5);
                }); 

            
        
            this.columns_Clips = [
                { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
                { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
                 
                { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
            ];
                
        }

        else if(this.recordId=='a0p8c00000Bd96UAAR'){
            
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isAdvisorTable = false;
            this.isIntractionCard = true;
            this.isIntractionTiles = false;
            this.isESGEnergy = false;
            this.themeCatagores = false;

            fetch(HIF1AllIntermediary) 
                .then((res) => res.json())
                .then((data) => {
                    this.data_Intermediatorymain = JSON.parse(JSON.stringify(data));
                    this.intermediayCount = this.data_Intermediatorymain.length;
                    this.data_Intermediatory = this.data_Intermediatorymain.slice(0, 5);
                });            
                
            fetch(ESGEnergyNewAllDeals) 
                .then((res) => res.json())
                .then((data) => {
                    this.dealDataMain = JSON.parse(JSON.stringify(0));
                    //this.dealCount = this.dealDataMain.length;
                    this.dealDataMain.length > 1 ? this.dealCount = this.dealDataMain.length : this.dealCount = 0;
                    this.data_deal = this.dealDataMain.slice(0, 5);
                }); 

            fetch(HIF1NewAllCompanies) 
                .then((res) => res.json())
                .then((data) => {
                    this.companyDataMain = JSON.parse(JSON.stringify(data));
                    this.companyCount = this.companyDataMain.length;
                    this.companyData = this.companyDataMain.slice(0, 5);
                }); 
                
            fetch(HFI1FinancialSponsors) 
                .then((res) => res.json())
                .then((data) => {
                    this.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                    this.FinancialSponsorCount = this.FinancialSponsorsDataMain.length;
                    this.FinancialSponsorsData = this.FinancialSponsorsDataMain.slice(0, 5);
                });   
                
            fetch(HIF1ServiceProvider) 
                .then((res) => res.json())
                .then((data) => {
                    this.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
                    this.serviceProviderCount = this.serviceProviderDataMain.length;
                    this.serviceProviderData = this.serviceProviderDataMain.slice(0, 5);
                });       

            fetch(HIF1AllClips) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipCount = this.clipDataMain.length;
                    this.clipData = this.clipDataMain.slice(0, 5);
                }); 

            fetch(HIF1Contacts) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 

            fetch(ESGTheme) 
                .then((res) => res.json())
                .then((data) => {
                    this.themeDataMain = JSON.parse(JSON.stringify(data));
                    this.themeCount = this.themeDataMain.length;
                    this.themeData = this.themeDataMain.slice(0, 5);
                }); 

            
        
            this.columns_Clips = [
                { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
                { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
                 
                { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
            ];

            this.columns_contact = [
                { label: 'Contact Name', hideDefaultActions: true,fieldName: 'entityTypeUrl', type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
                { label: 'Title', fieldName: 'firmNameUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},
                { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
                //{ label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
                { label: 'Interaction  Notes', fieldName: 'InteractionNoteUrl', type: 'button',hideDefaultActions: true, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'InteractionNoteType',},variant:'base' ,name:'InteractionNoteType', tooltip: {fieldName: 'InteractionNoteType'}}},
                { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                {label: 'Log Notes',type: 'button',  hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},                
            ];
                
        }


        else if(this.recordId == 'a0p8c00000Bd96ZAAR'){
            
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isAdvisorTable = false;
            this.isIntractionCard = true;
            this.isIntractionTiles = false;
            this.isESGEnergy = false;
            this.themeCatagores = false;

            fetch(PTAllIntermediary) 
                .then((res) => res.json())
                .then((data) => {
                    this.data_Intermediatorymain = JSON.parse(JSON.stringify(data));
                    this.intermediayCount = this.data_Intermediatorymain.length;
                    this.data_Intermediatory = this.data_Intermediatorymain.slice(0, 5);
                });            
                
            fetch(PTNewAllDeals) 
                .then((res) => res.json())
                .then((data) => {
                    this.dealDataMain = JSON.parse(JSON.stringify(data));
                    this.dealCount = this.dealDataMain.length;
                    this.data_deal = this.dealDataMain.slice(0, 5);
                }); 

            fetch(PTAllCompanies) 
                .then((res) => res.json())
                .then((data) => {
                    this.companyDataMain = JSON.parse(JSON.stringify(data));
                    this.companyCount = this.companyDataMain.length;
                    this.companyData = this.companyDataMain.slice(0, 5);
                }); 
                
            fetch(PTAAllPrivateEquity) 
                .then((res) => res.json())
                .then((data) => {
                    this.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                    this.FinancialSponsorCount = this.FinancialSponsorsDataMain.length;
                    this.FinancialSponsorsData = this.FinancialSponsorsDataMain.slice(0, 5);
                });   
                
            fetch(PTServiceProvider) 
                .then((res) => res.json())
                .then((data) => {
                    this.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
                    this.serviceProviderCount = this.serviceProviderDataMain.length;
                    this.serviceProviderData = this.serviceProviderDataMain.slice(0, 5);
                });       

            fetch(PTAllClips) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipCount = this.clipDataMain.length;
                    this.clipData = this.clipDataMain.slice(0, 5);
                }); 

            fetch(PTAllContacts) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 

            fetch(ESGTheme) 
                .then((res) => res.json())
                .then((data) => {
                    this.themeDataMain = JSON.parse(JSON.stringify(data));
                    this.themeCount = this.themeDataMain.length;
                    this.themeData = this.themeDataMain.slice(0, 5);
                }); 

            
        
            this.columns_Clips = [
                { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
                { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
                 
                { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                { label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
            ];

            this. columns_Intermediatory = [
                { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true, initialWidth:228,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
                { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button',hideDefaultActions: true,  initialWidth:150, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
                { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
                //{ label: 'Description', fieldName: 'descriptionUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'descriptionType',},variant:'base' , tooltip: {fieldName: 'descriptionType'}}},
                //{ label: 'Entity Type', fieldName: 'entityTypeTypeUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'entityTypeType',},variant:'base' , tooltip: {fieldName: 'entityTypeType'}}},
                //{ label: 'Last Interaction Date', fieldName: 'interactiondateTypeUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' ,name:'interactiondateType', tooltip: {fieldName: 'interactiondateType'}}},
                { label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'button',hideDefaultActions: true,  initialWidth:643,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}}, 
                //{ label: 'Total Deals', fieldName: 'totalDealsType', type: 'text', initialWidth:90, hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'totalDealsType',},variant:'base' ,name:'totalDealsType', tooltip: {fieldName: 'totalDealsType'}}}, 
                //{ label: 'Active Deals', fieldName: 'activeDealsType', type: 'text', initialWidth:100, hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'activeDealsType',},variant:'base' ,name:'activeDealsType', tooltip: {fieldName: 'activeDealsType'}}},
                //{ label: 'Added To Theme On', fieldName: 'addedToThemeOnUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addedToThemeOnType',},variant:'base' , tooltip: {fieldName: 'addedToThemeOnType'}}},
                {label: 'Log Notes',type: 'button', hideDefaultActions: true,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},              
            ]; 
                
        }

       

        

        else if(this.recordId == 'a0p8c00000BnQ2LAAV'){
            
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isAdvisorTable = false;
            this.isIntractionTiles = false;
            this.isESGEnergy = false;
            this.isIntractionCard = true;

            fetch(ESGEnergyNewAllIntermediary) 
                .then((res) => res.json())
                .then((data) => {
                    this.data_Intermediatorymain = JSON.parse(JSON.stringify(data));
                    this.intermediayCount = this.data_Intermediatorymain.length;
                    this.data_Intermediatory = this.data_Intermediatorymain.slice(0, 5);
                });            
                
            fetch(OTTDeals) 
                .then((res) => res.json())
                .then((data) => {
                    this.dealDataMain = JSON.parse(JSON.stringify(0));
                    //this.dealCount = this.dealDataMain.length;
                    this.dealDataMain.length > 1 ? this.dealCount = this.dealDataMain.length : this.dealCount = 0;
                    this.data_deal = this.dealDataMain.slice(0, 5);
                }); 

            fetch(ESGEnergyNewAllCompanies) 
                .then((res) => res.json())
                .then((data) => {
                    this.companyDataMain = JSON.parse(JSON.stringify(data));
                    this.companyCount = this.companyDataMain.length;
                    this.companyData = this.companyDataMain.slice(0, 5);
                }); 
                
            fetch(ESGAllFinancialSponsors) 
                .then((res) => res.json())
                .then((data) => {
                    this.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(0));
                    this.FinancialSponsorsDataMain.length > 1 ? this.FinancialSponsorCount = this.FinancialSponsorsDataMain.length : this.FinancialSponsorCount = 0;
                    //this.FinancialSponsorCount = this.FinancialSponsorsDataMain.length;
                    this.FinancialSponsorsData = this.FinancialSponsorsDataMain.slice(0, 5);
                });   
                
            fetch(ESGServiceProvider) 
                .then((res) => res.json())
                .then((data) => {
                    this.serviceProviderDataMain = JSON.parse(JSON.stringify(0));
                    this.serviceProviderDataMain.length > 1 ? this.serviceProviderCount = this.serviceProviderDataMain.length : this.serviceProviderCount = 0;
                    //this.serviceProviderCount = this.serviceProviderDataMain.length;
                    this.serviceProviderData = this.serviceProviderDataMain.slice(0, 5);
                });       

            fetch(ESGAllClips) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(0));
                    this.clipDataMain.length > 1 ?  this.clipCount = this.clipDataMain.length : this.clipCount = 0;
                    //this.clipCount = this.clipDataMain.length;
                    this.clipData = this.clipDataMain.slice(0, 5);
                }); 

                fetch(ESGTheme) 
                .then((res) => res.json())
                .then((data) => {
                    this.themeDataMain = JSON.parse(JSON.stringify(0));
                    //this.themeCount = 0;
                    //alert(this.themeCount);
                    this.themeDataMain.length > 1 ? this.themeCount = this.themeDataMain.length : this.themeCount = 0;
                    //this.themeCount = this.themeDataMain.length;
                    this.themeData = this.themeDataMain.slice(0, 5);
                }); 

            fetch(OTTContact) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 

            

            
        
            this.columns_Clips = [
                { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
                { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
                 
                { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
            ];
                
        }

        else if(this.recordId == 'a0p8c000007sgM2AAI'){
            
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isAdvisorTable = true;
            this.isIntractionTiles = false;
            this.isESGEnergy = true;
            

            fetch(ESGEnergyNewAllIntermediary) 
                .then((res) => res.json())
                .then((data) => {
                    this.data_Intermediatorymain = JSON.parse(JSON.stringify(data));
                    this.intermediayCount = this.data_Intermediatorymain.length;
                    this.data_Intermediatory = this.data_Intermediatorymain.slice(0, 5);
                });            
                
            fetch(ESGEnergyNewAllDeals) 
                .then((res) => res.json())
                .then((data) => {
                    this.dealDataMain = JSON.parse(JSON.stringify(data));
                    this.dealCount = this.dealDataMain.length;
                    this.data_deal = this.dealDataMain.slice(0, 5);
                }); 

            fetch(ESGEnergyCompanies) 
                .then((res) => res.json())
                .then((data) => {
                    this.companyDataMain = JSON.parse(JSON.stringify(data));
                    this.companyCount = this.companyDataMain.length;
                    this.companyData = this.companyDataMain.slice(0, 5);
                }); 
                
            fetch(ESGAllFinancialSponsors) 
                .then((res) => res.json())
                .then((data) => {
                    this.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                    this.FinancialSponsorCount = this.FinancialSponsorsDataMain.length;
                    this.FinancialSponsorsData = this.FinancialSponsorsDataMain.slice(0, 5);
                });   
                
            fetch(ESGServiceProvider) 
                .then((res) => res.json())
                .then((data) => {
                    this.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
                    this.serviceProviderCount = this.serviceProviderDataMain.length;
                    this.serviceProviderData = this.serviceProviderDataMain.slice(0, 5);
                });       

            fetch(ESGAllClips) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipCount = this.clipDataMain.length;
                    this.clipData = this.clipDataMain.slice(0, 5);
                }); 

            fetch(ESGAllContacts) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 

            fetch(ESGTheme) 
                .then((res) => res.json())
                .then((data) => {
                    this.themeDataMain = JSON.parse(JSON.stringify(data));
                    this.themeCount = this.themeDataMain.length;
                    this.themeData = this.themeDataMain.slice(0, 5);
                }); 

            
        
            this.columns_Clips = [
                { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
                { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
                 
                { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
            ];
                
        }

        else if(this.recordId == 'a0p8c000007rl23AAA') {
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isAdvisorTable = true;
            this.isIntractionTiles = false;

            fetch(SentureELCompany) 
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(data));
                this.companyCount = this.companyDataMain.length;
                this.companyData = this.companyDataMain.slice(0, 5);
            }); 

            fetch(SentureFinancialSponsors) 
            .then((res) => res.json())
            .then((data) => {
                this.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                this.FinancialSponsorCount = this.FinancialSponsorsDataMain.length;
                this.FinancialSponsorsData = this.FinancialSponsorsDataMain.slice(0, 5);
            }); 

            fetch(EOSentureAllIntermediary) 
                .then((res) => res.json())
                .then((data) => {
                    this.data_Intermediatorymain = JSON.parse(JSON.stringify(data));
                    this.intermediayCount = this.data_Intermediatorymain.length;
                    this.data_Intermediatory = this.data_Intermediatorymain.slice(0, 5);
                });            
                
            fetch(ESGAllDeals) 
                .then((res) => res.json())
                .then((data) => {
                    this.dealDataMain = JSON.parse(JSON.stringify(data));
                    this.dealCount = this.dealDataMain.length;
                    this.data_deal = this.dealDataMain.slice(0, 5);
                });            
            
            fetch(EOSentureGAllContacts) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 

            fetch(EOSentureGAllContacts) 
            .then((res) => res.json())
            .then((data) => {
                this.contactDataMain = JSON.parse(JSON.stringify(data));
                this.contactCount = this.contactDataMain.length;
                this.data_contact = this.contactDataMain.slice(0, 5);
            });    
            
            fetch(SentureELGTheme) 
            .then((res) => res.json())
            .then((data) => {
                this.themeDataMain = JSON.parse(JSON.stringify(data));
                this.themeCount = this.themeDataMain.length;
                this.themeData = this.themeDataMain.slice(0, 5);
            });

            fetch(ESGSentureEarlyLookClip) 
            .then((res) => res.json())
            .then((data) => {
                this.clipDataMain = JSON.parse(JSON.stringify(data));
                this.clipCount = this.clipDataMain.length;
                this.clipData = this.clipDataMain.slice(0, 5);
            });

            fetch(SentureServiceProvider) 
                .then((res) => res.json())
                .then((data) => {
                    this.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
                    this.serviceProviderCount = this.serviceProviderDataMain.length;
                    this.serviceProviderData = this.serviceProviderDataMain.slice(0, 5);
                });
            
                this.columns_Clips = [
                    { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                    //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
                    { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},

                    { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button',initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                    //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                ];

        }

        else if(this.recordId == 'a0p8c00000BnT8oAAF') {
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isAdvisorTable = false;
            this.isIntractionTiles = false;
            this.isIntractionCard = true;

            fetch(ESGEnergyNewAllCompanies) 
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(data));
                this.companyCount = this.companyDataMain.length;
                this.companyData = this.companyDataMain.slice(0, 5);
            });  

            fetch(SentureFinancialSponsors) 
            .then((res) => res.json())
            .then((data) => {
                this.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                this.FinancialSponsorCount = this.FinancialSponsorsDataMain.length;
                this.FinancialSponsorsData = this.FinancialSponsorsDataMain.slice(0, 5);
            }); 

            fetch(ESGEnergyNewAllIntermediary) 
            .then((res) => res.json())
            .then((data) => {
                this.data_Intermediatorymain = JSON.parse(JSON.stringify(data));
                this.intermediayCount = this.data_Intermediatorymain.length;
                this.data_Intermediatory = this.data_Intermediatorymain.slice(0, 5);
            });            
                
            fetch(RIADeals) 
                .then((res) => res.json())
                .then((data) => {
                    this.dealDataMain = JSON.parse(JSON.stringify(data));
                    this.dealCount = this.dealDataMain.length;
                    this.data_deal = this.dealDataMain.slice(0, 5);
                });            
            
                fetch(OTTContact) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                });

                
            
            fetch(SentureELGTheme) 
            .then((res) => res.json())
            .then((data) => {
                this.themeDataMain = JSON.parse(JSON.stringify(0));
                //this.themeCount = this.themeDataMain.length;
                this.themeDataMain.length > 1 ? this.themeCount = this.themeDataMain.length : this.themeCount = 0;
                this.themeData = this.themeDataMain.slice(0, 5);
            });

            fetch(RIAAllClips) 
            .then((res) => res.json())
            .then((data) => {
                this.clipDataMain = JSON.parse(JSON.stringify(data));
                this.clipCount = this.clipDataMain.length;
                this.clipData = this.clipDataMain.slice(0, 5);
            });

            fetch(SentureServiceProvider) 
                .then((res) => res.json())
                .then((data) => {
                    this.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
                    this.serviceProviderCount = this.serviceProviderDataMain.length;
                    this.serviceProviderData = this.serviceProviderDataMain.slice(0, 5);
                });
            
                this.columns_Clips = [
                    { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                    //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
                    { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},

                    { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button',initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                    //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                    { label: 'Created By', fieldName: 'createdby',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'createdby' }, tooltip: { fieldName: 'createdby' }, variant:'base', tooltip: { fieldName: 'createdby' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
                ];

        }

        else if(this.recordId == 'a0p8c00000BSToxAAH') {
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isAdvisorTable = false;
            this.isIntractionTiles = true;

            fetch(CDIOCompany) 
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(data));
                this.companyCount = this.companyDataMain.length;
                this.companyData = this.companyDataMain.slice(0, 5);
            }); 

            fetch(SentureFinancialSponsors) 
            .then((res) => res.json())
            .then((data) => {
                this.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(0));
                this.FinancialSponsorsDataMain.length >= 1 ? this.FinancialSponsorCount = this.FinancialSponsorsDataMain.length : this.FinancialSponsorCount = 0;
                this.FinancialSponsorsData = this.FinancialSponsorsDataMain.slice(0, 5);
            }); 

            fetch(CDIOIntermediary) 
                .then((res) => res.json())
                .then((data) => {
                    this.data_Intermediatorymain = JSON.parse(JSON.stringify(data));
                    this.intermediayCount = this.data_Intermediatorymain.length;
                    this.data_Intermediatory = this.data_Intermediatorymain.slice(0, 5);
                });            
                
            fetch(ESGAllDeals) 
                .then((res) => res.json())
                .then((data) => {
                    this.dealDataMain = JSON.parse(JSON.stringify(0));
                    this.dealDataMain.length >= 1 ? this.dealCount = this.dealDataMain.length : this.dealCount = 0;
                    this.data_deal = this.dealDataMain.slice(0, 5);
                });            
            
            fetch(CDIOAllContacts) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 
              
            
            fetch(SentureELGTheme) 
            .then((res) => res.json())
            .then((data) => {
                this.themeDataMain = JSON.parse(JSON.stringify(0));
                //this.themeCount = this.themeDataMain.length;
                this.themeDataMain.length >= 1 ? this.themeCount = this.themeDataMain.length : this.themeCount = 0;
                this.themeData = this.themeDataMain.slice(0, 5);
            });

            fetch(CDIOClip) 
            .then((res) => res.json())
            .then((data) => {
                this.clipDataMain = JSON.parse(JSON.stringify(data));
                this.clipCount = this.clipDataMain.length;
                this.clipData = this.clipDataMain.slice(0, 5);
            });

            fetch(CDIOServiceProvider) 
                .then((res) => res.json())
                .then((data) => {
                    this.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
                    this.serviceProviderCount = this.serviceProviderDataMain.length;
                    this.serviceProviderData = this.serviceProviderDataMain.slice(0, 5);
                });
            
                this.columns_Clips = [
                    { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                    //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
                    { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},

                    { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button',initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                    //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                    
                ];

        }

        else if(this.recordId=='a0p8c000007rkt5AAA') {
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isAdvisorTable = false;
            this.isIntractionTiles = true;

            fetch(PayrollBenefitAllIntermediary) 
                .then((res) => res.json())
                .then((data) => {
                    this.data_Intermediatorymain = JSON.parse(JSON.stringify(data));
                    this.intermediayCount = this.data_Intermediatorymain.length;
                    this.data_Intermediatory = this.data_Intermediatorymain.slice(0, 5);
                }); 

            fetch(DealSizeAllCompany) 
                .then((res) => res.json())
                .then((data) => {
                    this.companyDataMain = JSON.parse(JSON.stringify(data));
                    this.companyCount = this.companyDataMain.length;
                    this.companyData = this.companyDataMain.slice(0, 5);
                });  
                
            fetch(PayRollFinancialSponsors) 
                .then((res) => res.json())
                .then((data) => {
                    this.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                    this.FinancialSponsorCount = this.FinancialSponsorsDataMain.length;
                    this.FinancialSponsorsData = this.FinancialSponsorsDataMain.slice(0, 5);
                });     
                
            fetch(DealSizeAllDeals) 
                .then((res) => res.json())
                .then((data) => {
                    this.dealDataMain = JSON.parse(JSON.stringify(data));
                    this.dealCount = this.dealDataMain.length;
                    this.data_deal = this.dealDataMain.slice(0, 5);
                });  

            fetch(DealSizeAllContacts) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 
                
                
                fetch(PayrollBenefitDealAllClips) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipCount = this.clipDataMain.length;
                    this.clipData = this.clipDataMain.slice(0, 5);
                });

                fetch(PayRollSeviceProvider) 
                .then((res) => res.json())
                .then((data) => {
                    this.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
                    this.serviceProviderCount = this.serviceProviderDataMain.length;
                    this.serviceProviderData = this.serviceProviderDataMain.slice(0, 5);
                });

                fetch(PayRollTheme) 
                .then((res) => res.json())
                .then((data) => {
                    this.themeDataMain = JSON.parse(JSON.stringify(data));
                    this.themeCount = this.themeDataMain.length;
                    this.themeData = this.themeDataMain.slice(0, 5);
                });
            
                this.columns_Clips = [
                    { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                    //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
                    { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630,typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                    { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                    //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                ];
                
        }


        // Campaign - Sumo Logic Starts here
       else if(this.recordId == 'a0pKa00000cExJdIAK') {
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isAdvisorTable = false;
            this.isIntractionTiles = false;
            this.isIntractionCard = true;
            this.intermediayCount = '0';
            this.FinancialSponsorCount = '0';
            this.serviceProviderCount = '0';
            this.dealCount = '0';

            // fetch(PayrollBenefitAllIntermediary) 
            //     .then((res) => res.json())
            //     .then((data) => {
            //         this.data_Intermediatorymain = JSON.parse(JSON.stringify(data));
            //         this.intermediayCount = this.data_Intermediatorymain.length;
            //         this.data_Intermediatory = this.data_Intermediatorymain.slice(0, 5);
            //     }); 

            fetch(DealSizeAllCompany) 
                .then((res) => res.json())
                .then((data) => {
                    this.companyDataMain = JSON.parse(JSON.stringify(data));
                    this.companyCount = this.companyDataMain.length;
                    this.companyData = this.companyDataMain.slice(0, 5);
                });  
                
            // fetch(PayRollFinancialSponsors) 
            //     .then((res) => res.json())
            //     .then((data) => {
            //         this.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(data));
            //         this.FinancialSponsorCount = this.FinancialSponsorsDataMain.length;
            //         this.FinancialSponsorsData = this.FinancialSponsorsDataMain.slice(0, 5);
            //     });     
                
            // fetch(DealSizeAllDeals) 
            //     .then((res) => res.json())
            //     .then((data) => {
            //         this.dealDataMain = JSON.parse(JSON.stringify(data));
            //         this.dealCount = this.dealDataMain.length;
            //         this.data_deal = this.dealDataMain.slice(0, 5);
            //     });  

            fetch(DealSizeAllContacts) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 
                
                
                fetch(PayrollBenefitDealAllClips) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipCount = this.clipDataMain.length;
                    this.clipData = this.clipDataMain.slice(0, 5);
                });

                // fetch(PayRollSeviceProvider) 
                // .then((res) => res.json())
                // .then((data) => {
                //     this.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
                //     this.serviceProviderCount = this.serviceProviderDataMain.length;
                //     this.serviceProviderData = this.serviceProviderDataMain.slice(0, 5);
                // });

                fetch(PayRollTheme) 
                .then((res) => res.json())
                .then((data) => {
                    this.themeDataMain = JSON.parse(JSON.stringify(data));
                    this.themeCount = this.themeDataMain.length;
                    this.themeData = this.themeDataMain.slice(0, 5);
                });
            
                this.columns_Clips = [
                    { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                    //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
                    { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630,typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                    { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                    //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                ];
                
        }
        //Campaign - Sumo Logic Ends here
        
        else if(this.recordId=='a0p8c000007szbXAAQ') {
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isAdvisorTable = false;
            this.isIntractionTiles = true;

            fetch(ESGAllIntermediary) 
                .then((res) => res.json())
                .then((data) => {
                    this.data_Intermediatorymain = JSON.parse(JSON.stringify(data));
                    this.intermediayCount = this.data_Intermediatorymain.length;
                    this.data_Intermediatory = this.data_Intermediatorymain.slice(0, 5);
                }); 

            fetch(TechEnabledSCOAllCompanies) 
                .then((res) => res.json())
                .then((data) => {
                    this.companyDataMain = JSON.parse(JSON.stringify(data));
                    this.companyCount = this.companyDataMain.length;
                    this.companyData = this.companyDataMain.slice(0, 5);
                });  
                
            fetch(ESGAllFinancialSponsors) 
                .then((res) => res.json())
                .then((data) => {
                    this.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                    this.FinancialSponsorCount = this.FinancialSponsorsDataMain.length;
                    this.FinancialSponsorsData = this.FinancialSponsorsDataMain.slice(0, 5);
                });     
                
            fetch(ESGAllDeals) 
                .then((res) => res.json())
                .then((data) => {
                    this.dealDataMain = JSON.parse(JSON.stringify(data));
                    this.dealCount = this.dealDataMain.length;
                    this.data_deal = this.dealDataMain.slice(0, 5);
                });  

            fetch(DealSizeAllContacts) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 
                
                
            fetch(TechEnabledSCOAllClips) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipCount = this.clipDataMain.length;
                    this.clipData = this.clipDataMain.slice(0, 5);
                });

            fetch(ESGServiceProvider) 
                .then((res) => res.json())
                .then((data) => {
                    this.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
                    this.serviceProviderCount = this.serviceProviderDataMain.length;
                    this.serviceProviderData = this.serviceProviderDataMain.slice(0, 5);
                });

            fetch(ESGTheme) 
                .then((res) => res.json())
                .then((data) => {
                    this.themeDataMain = JSON.parse(JSON.stringify(data));
                    this.themeCount = this.themeDataMain.length;
                    this.themeData = this.themeDataMain.slice(0, 5);
                });
            
                this.columns_Clips = [
                    { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                    //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
                    { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630,typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                    { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                    //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                ];
                
        }

        else if(this.recordId=='a0p8c000006xKvJAAU') {
            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isAdvisorTable = false;
            this.isIntractionTiles = true;

            this.isCompaniesGPO = true;
            this.isCompaniesCX = false;
            this.isintermediaryGpo = true;
            this.isintermediaryCX = false;
            this.isDeafultGrid = true;
            this.isCustomeExpManagement = false;
            this.isAdvisorTable = true;
            this.isIntractionTiles = false;
            this.isESGEnergy = false;

            fetch(ESGEnergyNewAllIntermediary) 
                .then((res) => res.json())
                .then((data) => {
                    this.data_Intermediatorymain = JSON.parse(JSON.stringify(data));
                    this.data_Intermediatorymain.length >= 1 ? this.intermediayCount = this.data_Intermediatorymain.length : this.intermediayCount = 0;
                    this.data_Intermediatory = this.data_Intermediatorymain.slice(0, 5);
                });            
                
            fetch(ESGEnergyNewAllDeals) 
                .then((res) => res.json())
                .then((data) => {
                    this.dealDataMain = JSON.parse(JSON.stringify(0));
                    this.dealDataMain.length >= 1 ? this.dealCount = this.dealDataMain.length : this.dealCount = 0; 
                    this.data_deal = this.dealDataMain.slice(0, 5);
                }); 

            fetch(ESGEnergyCompanies) 
                .then((res) => res.json())
                .then((data) => {
                    this.companyDataMain = JSON.parse(JSON.stringify(0));
                    this.companyDataMain.length >= 1 ? this.companyCount = this.companyDataMain.length : this.companyCount = 0; 
                    this.companyData = this.companyDataMain.slice(0, 5);
                }); 
                
            fetch(ESGAllFinancialSponsors) 
                .then((res) => res.json())
                .then((data) => {
                    this.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                    this.FinancialSponsorsDataMain.length >= 1 ? this.FinancialSponsorCount = this.FinancialSponsorsDataMain.length : this.FinancialSponsorCount = 0;
                    this.FinancialSponsorsData = this.FinancialSponsorsDataMain.slice(0, 5);
                });   
                
            fetch(ESGServiceProvider) 
                .then((res) => res.json())
                .then((data) => {
                    this.serviceProviderDataMain = JSON.parse(JSON.stringify(0));
                    this.serviceProviderDataMain.length >= 1 ? this.serviceProviderCount = this.serviceProviderDataMain.length : this.serviceProviderCount = 0; 
                    this.serviceProviderData = this.serviceProviderDataMain.slice(0, 5);
                });       

            fetch(ESGAllClips) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(0));
                    this.clipDataMain.length >= 1 ? this.clipCount = this.clipDataMain.length : this.clipCount = 0; 
                    this.clipData = this.clipDataMain.slice(0, 5);
                }); 

            fetch(ESGAllContacts) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 

            fetch(ESGTheme) 
                .then((res) => res.json())
                .then((data) => {
                    this.themeDataMain = JSON.parse(JSON.stringify(0));
                    this.themeDataMain.length >= 1 ? this.themeCount = this.themeDataMain.length : this.themeCount = 0; 
                    this.themeData = this.themeDataMain.slice(0, 5);
                }); 
            
                this.columns_Clips = [
                    { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                    //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
                    { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630,typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                    { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                    //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                ];
                
        }

    } 



    column_serviceProvidor = [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'button',hideDefaultActions: true, initialWidth:180,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, variant:'base' , target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button',hideDefaultActions: true,  initialWidth:150, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        //{ label: 'Description', fieldName: 'descriptionUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'descriptionType',},variant:'base' , tooltip: {fieldName: 'descriptionType'}}},
        //{ label: 'Entity Type', fieldName: 'entityTypeUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'entityType1',},variant:'base' , tooltip: {fieldName: 'entityType1'}}},
        //{ label: 'Last Interaction Date', fieldName: 'lastInteractionDateUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'lastInteractionDate',},variant:'base' ,name:'lastInteractionDate', tooltip: {fieldName: 'lastInteractionDate'}}},
        { label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'button',hideDefaultActions: true,  initialWidth:643, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}}, 
        //{ label: 'Added To Theme On', fieldName: 'addedToThemeOnUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addedToThemeOn',},variant:'base' , tooltip: {fieldName: 'addedToThemeOn'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},              
    ];

    data_Clips = [
        {lognoteIcon: 'utility:new_direct_message',entityType: 'Challenges in the renewables industry', entityTypeUrl:'www.google.com',  summary: 'The renewables industry, which includes solar, wind, hydro, geothermal, and biomass energy, is facing several challenges that are hindering its growth and development.', notes: '1. Cost: While the cost of renewable energy technologies has decreased significantly over the years, it still remains a challenge for the industry to compete with conventional energy sources like coal and natural gas. This is especially true for large-scale renewable energy projects. \n2. Intermittency: Renewable energy sources like wind and solar are intermittent, meaning they can only generate electricity when the wind is blowing or the sun is shining. This makes it difficult to rely solely on renewable energy sources for electricity. \n3. Storage: Energy storage technologies like batteries are still expensive and not yet efficient enough to store large amounts of renewable energy for long periods of time. This limits the ability of renewables to provide electricity during periods of high demand or when the wind isn\'t blowing or the sun isn\'t shining. \n4. Grid infrastructure: The existing electricity grid infrastructure was not designed to accommodate large amounts of intermittent renewable energy sources. Upgrades to the grid are needed to accommodate the integration of renewable energy sources into the grid. \n5. Policy and regulatory barriers: Policy and regulatory barriers can create obstacles for the development and deployment of renewable energy technologies. This includes policies that favor conventional energy sources over renewables, as well as regulations that make it difficult for renewable energy projects to obtain financing or permits. \n6. Public perception: Finally, there are still some misconceptions and negative perceptions about renewable energy technologies among the public. This can create resistance to the development of renewable energy projects in certain communities', date: '03/30/2023', tags: 'ESG- Energy, Christine Wilkinson, Robert Lozano, Michele Chandler Note: Christine, Robert Lozano'},   
        {lognoteIcon: 'utility:new_direct_message',entityType: 'Meeting Prep Research for CleanChoice CEO', entityTypeUrl:'www.google.com',  summary: 'Collated intelligence about hydro from past meeting intel with Rick Rozman, John Harper and KPMG', notes: 'From the meeting with Rick Rozman:\nLong-sizzling interest in green hydrogen ignited with the IRA’s enactment in August 2022. The law’s $3 per kilogram tax credit for eligible “clean” hydrogen could make it price-competitive with higher carbon “gray” hydrogen in much of the country. While challenges such as lack of infrastructure still make hydrogen uneconomic for some uses, new IRA-driven economics could open avenues for renewable energy developers and producers to benefit in 2023.\nFrom our Cyber expert, John Harper:\nOne sign that the renewable energy industry is maturing is that it’s increasingly the target of cyberattacks. Cyber threats are expected to rise in 2023 and beyond as the clean energy transition progresses, focusing on both utility-scale and distributed renewable energy resources. Utilities and renewable developers are also expected to continue staffing up cybersecurity departments amid a growing gap in qualified cybersecurity talent.\nFrom KPMG:\nBy mid-2022, the US offshore wind project development pipeline had grown to more than 40 gigawatts (GW) of potential generating capacity across 12 states. Currently, just 42 megawatts (MW) of capacity is operational, about 1 GW is under construction, and almost 19 GW is in the permitting phase. A further 20 GW is in the siting and planning phases and will likely take many more years to develop. So, the next few years could be critical for addressing challenges to unlock that growth.', date: '02/10/2023', tags: 'ESG- Energy, Christine Wilkinson, Robert Lozano, Michele Chandler Note: Christine, Robert Lozano'},
        {lognoteIcon: 'utility:new_direct_message',entityType: 'Asia Pacific Petroleum Conference 2022, Singapore', entityTypeUrl:'www.google.com',  summary: 'Internal Notes From Asia Pacific Petroleum Conference 2022', notes: 'Saudi Aramco raised its multi-billion dollar investment in China by finalizing and upgrading a planned joint venture in northeast China and acquiring an expanded stake in a privately controlled petrochemical group. Aramco agreed to acquire a 10% stake in privately controlled Rongsheng Petrochemical Co Ltd for about $3.6 billion.\nFrom Deloitte report:\nBy practicing capital discipline and focusing on cash flow generation and payout, the global upstream industry is projected to generate its highest-ever free cash flows of $1.4 trillion by the end of 2022 (at an assumed annual Brent oil price of $106 per barrel). Now all eyes are on upstream companies to see if they will continue to prioritize shareholder payouts or increase their hydrocarbon reinvestment rate, driven by the urgency to provide affordable energy to the world.\nSupportive policies, in combination with higher O&G cash flows in 2022, have enabled O&G companies to increase investment in clean energy. While this investment is expected to continue increasing, several factors could influence the pace of investment or shift the clean energy focus over the next 12 months.', date: '11/15/2022', tags: 'ESG- Energy, Christine Wilkinson, Robert Lozano, Michele Chandler Note: Christine, Robert Lozano'},   
        {lognoteIcon: 'utility:new_direct_message',entityType: 'Summary of Key Conversations with Investment Banks', entityTypeUrl:'www.google.com',  summary: 'Sector intel from various Investment banks', notes: 'Houlihan Lokey – Jonathan talked to them last week, he is taking point on two opportunities they are working on.\nMizuho – No one in our team seems to have talked to them in 12 months. Who should be covering?\nRaymond James – We have a meeting coming up with them next month. Team researching items for the meeting\nStephens – We have a lot going on with them that we need to coordinate. Rick, Scott, and Lisa and engaged with different bankers. Will consolidate notes from all conversations.', date: '04/10/2022', tags: 'ESG- Energy, Christine Wilkinson, Robert Lozano, Michele Chandler Note: Christine, Robert Lozano, Houlihan Lokey, Raymond James, Stephens, Mizuho'},   
        {lognoteIcon: 'utility:new_direct_message',entityType: 'Renewables Q&A', entityTypeUrl:'www.google.com',  summary: 'List of open questions that we need help on', notes: '1. Does anyone have knowledge about the regulation that congress passed last year about privacy in the CX industry?\n2. What are some conferences / events our team should attend?\n3. Besides Peter Walter, are there any other experts we know in this sector?\n4. Is there any application of AI technology (or something like ChatGPT) in this sector?', date: '01/04/2022', tags: 'ESG- Energy, Christine Wilkinson, Robert Lozano, Michele Chandler Note: Christine, Robert Lozano'},   
        
    ];

    companyColumns= [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true, initialWidth:180,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button', initialWidth:150, hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        { label: 'Interaction Notes', fieldName: 'interactionNotesUrl', type: 'button', initialWidth:663, hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}}, 
        {label: 'Log Notes',type: 'button', hideDefaultActions: true,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},              
    ]; 
    
    
    columnsthemes= [
        { label: 'Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true,initialWidth:1000,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},              
    ]; 

    columns_Intermediatory = [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true, initialWidth:228,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button',hideDefaultActions: true,  initialWidth:150, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        //{ label: 'Description', fieldName: 'descriptionUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'descriptionType',},variant:'base' , tooltip: {fieldName: 'descriptionType'}}},
        //{ label: 'Entity Type', fieldName: 'entityTypeTypeUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'entityTypeType',},variant:'base' , tooltip: {fieldName: 'entityTypeType'}}},
        //{ label: 'Last Interaction Date', fieldName: 'interactiondateTypeUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' ,name:'interactiondateType', tooltip: {fieldName: 'interactiondateType'}}},
        { label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'button',hideDefaultActions: true,  initialWidth:425,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}}, 
        { label: 'Total Deals', fieldName: 'totalDealsType', type: 'text', initialWidth:90, hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'totalDealsType',},variant:'base' ,name:'totalDealsType', tooltip: {fieldName: 'totalDealsType'}}}, 
        { label: 'Active Deals', fieldName: 'activeDealsType', type: 'text', initialWidth:100, hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'activeDealsType',},variant:'base' ,name:'activeDealsType', tooltip: {fieldName: 'activeDealsType'}}},
        //{ label: 'Added To Theme On', fieldName: 'addedToThemeOnUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addedToThemeOnType',},variant:'base' , tooltip: {fieldName: 'addedToThemeOnType'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},              
    ]; 

    columns_contact = [
        { label: 'Contact Name', hideDefaultActions: true,fieldName: 'entityTypeUrl', type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Firm Name', fieldName: 'firmNameUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        
        //{ label: 'Description', fieldName: 'descriptionUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'descriptionType',},variant:'base' , tooltip: {fieldName: 'descriptionType'}}},
        //{ label: 'Last Interaction Date', fieldName: 'lastInteractionDateUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'lastInteractionDateType',},variant:'base' ,name:'lastInteractionDateType', tooltip: {fieldName: 'lastInteractionDateType'}}},
        { label: 'Interaction  Notes', fieldName: 'InteractionNoteUrl', type: 'button',hideDefaultActions: true, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'InteractionNoteType',},variant:'base' ,name:'InteractionNoteType', tooltip: {fieldName: 'InteractionNoteType'}}},
        //{ label: 'Added To Theme On', fieldName: 'addedThemeOnUrl', type: 'url',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addedThemeOnType',},variant:'base' , tooltip: {fieldName: 'F'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},                
    ];    

    columns_deal = [
        { label: 'Deal Name', fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_self', tooltip: {fieldName: 'entityType'}}},
        { label: 'Firm Name', fieldName: 'firmNameUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},
        { label: 'Stage', fieldName: 'stage',hideDefaultActions: true, type: 'text',sortable: false,},
        { label: 'Comments', fieldName: 'description', type: 'button',hideDefaultActions: true, sortable: false, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'description',},variant:'base' , tooltip: {fieldName: 'description'}}},
        { label: 'Date Received', fieldName: 'interactiondateURL', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' ,tooltip: {fieldName: 'interactiondateType'}}},
        //{ label: 'Added To Theme On', fieldName: 'interactiondateURL', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addToThemeDateType',},variant:'base' , tooltip: {fieldName: 'addToThemeDateType'}}},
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
        .text_des:hover{
            text-decoration: none;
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