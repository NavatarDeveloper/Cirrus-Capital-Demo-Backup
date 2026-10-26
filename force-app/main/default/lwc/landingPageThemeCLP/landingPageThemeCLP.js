import { LightningElement, api, track, wire } from 'lwc';
import { NavigationMixin, CurrentPageReference } from 'lightning/navigation';
import { helper } from './landingPageThemeCLPHelper.js';
import ESGAllClipsCLP from '@salesforce/resourceUrl/ESGAllClipsCLP';
import ESGAllCompany from '@salesforce/resourceUrl/ESGAllCompany';
import ESGAllContactsCLP from '@salesforce/resourceUrl/ESGAllContactsCLP';
import ESGAllPrivateEquity from '@salesforce/resourceUrl/ESGAllPrivateEquity';
import ESGAllHedgeFunds from '@salesforce/resourceUrl/ESGAllHedgeFunds';
import ESGAllPrimeBroker from '@salesforce/resourceUrl/ESGAllPrimeBroker';
import ESGAllPlacementAgent from '@salesforce/resourceUrl/ESGAllPlacementAgent';
import ESGAllFundInvestment from '@salesforce/resourceUrl/ESGAllFundInvestment';
import ESGAllDirectInvestment from '@salesforce/resourceUrl/ESGAllDirectInvestment';
import ESGAllRealEstateInvestments from '@salesforce/resourceUrl/ESGAllRealEstateInvestments';
import ESGAllExternalFund from '@salesforce/resourceUrl/ESGAllExternalFund';
import ESGAllFiles from '@salesforce/resourceUrl/ESGAllFiles';
import Top100AllCompany from '@salesforce/resourceUrl/Top100AllCompany';
import Top100AllDirectInvestment from '@salesforce/resourceUrl/Top100AllDirectInvestment';
import Top100AllPrivateEquity from '@salesforce/resourceUrl/Top100AllPrivateEquity';
import ESGAllConsultants from '@salesforce/resourceUrl/ESGAllConsultants';
import ESGAllCreditInvestment from '@salesforce/resourceUrl/ESGAllCreditInvestment';
import ESGAllPrivateEquityInvestments from '@salesforce/resourceUrl/ESGAllPrivateEquityInvestments';
import ESGAllHedgeFundInvestments from '@salesforce/resourceUrl/ESGAllHedgeFundInvestments';
import ESGAllConsultantsCLP2 from '@salesforce/resourceUrl/ESGAllConsultantsCLP2';
import EMAllClipsCLP from '@salesforce/resourceUrl/EMAllClipsCLP';
import EMAllConsultants from '@salesforce/resourceUrl/EMAllConsultants';
import EMAllHedgeFundsCLP2 from '@salesforce/resourceUrl/EMAllHedgeFundsCLP2';
import EMAllPrivateEquity from '@salesforce/resourceUrl/EMAllPrivateEquity';
import EMAllPrimeBroker from '@salesforce/resourceUrl/EMAllPrimeBroker';
import EMAllPlacementAgent from '@salesforce/resourceUrl/EMAllPlacementAgent';
import EMAllContactsCLP from '@salesforce/resourceUrl/EMAllContactsCLP';
import EMCreditInvestments from '@salesforce/resourceUrl/EMCreditInvestments';
import EMAllDirectInvestment from '@salesforce/resourceUrl/EMAllDirectInvestment';
import EMAllPrivateEquityInvestments from '@salesforce/resourceUrl/EMAllPrivateEquityInvestments';
import EMAllRealEstateInvestments from '@salesforce/resourceUrl/EMAllRealEstateInvestments';
import EMGAllFiles from '@salesforce/resourceUrl/EMGAllFiles';
import EMAllExternalFund from '@salesforce/resourceUrl/EMAllExternalFund';
import LPFAllClipsCLP from '@salesforce/resourceUrl/LPFAllClipsCLP';
import LPFAllHedgeFundsCLP2 from '@salesforce/resourceUrl/LPFAllHedgeFundsCLP2';
import LPFAllContactsCLP from '@salesforce/resourceUrl/LPFAllContactsCLP';
import LPFAllPrivateEquityInvestments from '@salesforce/resourceUrl/LPFAllPrivateEquityInvestments';
import LPFAllHedgeFundInvestments from '@salesforce/resourceUrl/LPFAllHedgeFundInvestments';
import LPFAllRealEstateInvestments from '@salesforce/resourceUrl/LPFAllRealEstateInvestments';
import EMAllHedgeFundInvestments from '@salesforce/resourceUrl/EMAllHedgeFundInvestments';
import LPFAllPrivateEquity from '@salesforce/resourceUrl/LPFAllPrivateEquity';
import ESGAllCompanyMoz from '@salesforce/resourceUrl/ESGAllCompanyMoz';
import ESGAllFund from '@salesforce/resourceUrl/ESGAllFund';
import ESGAllPrivateEquity2 from '@salesforce/resourceUrl/ESGAllPrivateEquity2';
import SRPFHAllClipsCLP from '@salesforce/resourceUrl/SRPFHAllClipsCLP';
import SRPFHAllPrivateEquity from '@salesforce/resourceUrl/SRPFHAllPrivateEquity';





export default class LandingPageThemeCLP extends NavigationMixin(LightningElement) {
    
   
   @api recordId;
   @api compThemeCls;

    isDeafultGrid = false;    
    isPreviewIamge = false;
    isDataTableClipClick = false;
    showModalTest = false;
    isESGEnergy = false;
    isPrivateEquityMain = false;
    HedgeFundsMain = false;
    isPrimeBrokerMain = false;
    isCompanyMain = false;
    isPlacementAgentMain = false;  
    isContactMain = false;
    isFundInvestmentMain = false;
    isDirectInvestmentMain = false;
    isRealEstateInvestmentsMain = false;
    isExternalFundMain = false;
    isfilesMain = false;
    isConsultants = false;
    isCreditInvestmentMain = false;
    isIntractionCard = false;
    isIntractionCardCLP = false;
    isAdvisorTable = false;
    isPrivateEquityInvestmentsMain = false;
    isHedgeFundInvestmentsMain = false;
    isFundData=false;
    

    resultText='Advisor';
    @track refreshCheck = false;
    @track clipDataMain = [];
    @track clipData = [];
    @track PrivateEquityData = [];
    @track PrivateEquityDataMain = [];
    @track contactDataMain = [];
    @track data_contact = [];  
    @track HedgeFundsData = [];
    @track HedgeFundsDataMain = []; 
    @track CompanyData = [];
    @track companyDataMain = [];
    @track PrimeBrokerData = [];
    @track PrimeBrokerDataMain = [];
    @track PlacementAgentData = [];
    @track PlacementAgentDataMain = [];
    @track FundInvestmentData = [];
    @track FundInvestmentDataMain = [];
    @track DirectInvestmentData = [];
    @track DirectInvestmentDataMain = [];
    @track RealEstateInvestmentsData = [];
    @track RealEstateInvestmentsDataMain = [];
    @track ExternalFundData = [];
    @track ExternalFundDataMain = [];
    @track ConsultantsDataMain = [];
    @track ConsultantsData = [];
    @track CreditInvestmentsDataMain = [];
    @track CreditInvestmentsData = [];
    @track PrivateEquityInvestmentsDataMain = [];
    @track PrivateEquityInvestmentsData = [];
    @track HedgeFundsInvestmentsDataMain = [];
    @track HedgeFundsInvestmentsData = [];

    


    addThemeRecordPop(event){
        //console.log(event.target.className);
        this.compThemeCls = event.currentTarget.dataset.id;
        //console.log(this.compThemeCls);
        const objChild = this.template.querySelector('c-add-Record-To-Theme');
        objChild.openModal(this.recordId,this.compThemeCls);
    } 
    addThemeRecordPopClp(event){
        //console.log(event.target.className);
        this.compThemeCls = event.currentTarget.dataset.id;
        //console.log(this.compThemeCls);
        const objChild = this.template.querySelector('c-add-Record-To-Theme-Clp');
        objChild.openModal(this.recordId,this.compThemeCls);
    } 

    topFunction(){
        const scrollOptions = {
            left: 0,
            top: 1050,
            behavior: 'smooth'
        }
        setTimeout(()=>{
            window.scrollTo(scrollOptions);
        },100)
        
    }

    @wire(CurrentPageReference)
    getStateParameters(currentPageReference) {
        if(currentPageReference){
            if(this.recordId == 'a0p8c000007rmmsAAA'){
                this.topFunction();
            }
            
        }
    }
    
    onAllClick(){
        this.isDeafultGrid = true;
        
        this.isPrivateEquityNewMain = false;
        this.isFundData = false;
        this.isHedgeFundInvestmentsMain = false;
        this.isPrivateEquityInvestmentsMain = false;
        this.isCreditInvestmentMain = false;
        this.isConsultants = false;
        this.isfilesMain = false;
        this.isExternalFundMain = false;
        this.isRealEstateInvestmentsMain = false;
        this.isDirectInvestmentMain = false;
        this.isFundInvestmentMain = false;
        this.isContactMain = false;
        this.isPlacementAgentMain = false;  
        this.isPrimeBrokerMain = false;
        this.isDataTableClipClick = false;
        this.isPreviewIamge = false;  
        this.isPrivateEquityMain = false;
        this.isCompanyMain = false;
        this.isHedgeFundsMain = false;
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);
    }

    onClipsClick(){
        const element = this.template.querySelector('[data-id="clips_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.resultText='clips';
        this.isDataTableClipClick = true;
        
        this.isPrivateEquityNewMain = false;
        this.isFundData = false;
        this.isHedgeFundInvestmentsMain = false;
        this.isPrivateEquityInvestmentsMain = false;
        this.isCreditInvestmentMain = false;
        this.isConsultants = false;
        this.isfilesMain = false;
        this.isExternalFundMain = false;
        this.isRealEstateInvestmentsMain = false;
        this.isDirectInvestmentMain = false;
        this.isFundInvestmentMain = false;
        this.isContactMain = false;
        this.isPlacementAgentMain = false;  
        this.isPrimeBrokerMain = false;
        this.isHedgeFundsMain = false;
        this.isCompanyMain = false;
        this.isPrivateEquityMain = false;
        this.isDeafultGrid = false;       
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;        
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    } 
    
    onPrivateEquityClick(){
        const element = this.template.querySelector('[data-id="PrivateEquity_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.resultText='Private Equity';
        this.isPrivateEquityMain = true;
        
        this.isPrivateEquityNewMain = false;
        this.isFundData = false;
        this.isHedgeFundInvestmentsMain = false;
        this.isPrivateEquityInvestmentsMain = false;
        this.isCreditInvestmentMain = false;
        this.isConsultants = false;
        this.isfilesMain = false;
        this.isExternalFundMain = false;
        this.isRealEstateInvestmentsMain = false;
        this.isDirectInvestmentMain = false;
        this.isFundInvestmentMain = false;
        this.isContactMain = false;
        this.isPlacementAgentMain = false;  
        this.isPrimeBrokerMain = false;
        this.isHedgeFundsMain = false;
        this.isCompanyMain = false;
        this.isDataTableClipClick = false;
        this.isDeafultGrid = false;       
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;        
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onPrivateEquityNewClick(){
        const element = this.template.querySelector('[data-id="privateEquityNew_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.resultText='Private Equity';
        this.isPrivateEquityNewMain = true;
        
        this.isFundData = false;
        this.isHedgeFundInvestmentsMain = false;
        this.isPrivateEquityInvestmentsMain = false;
        this.isCreditInvestmentMain = false;
        this.isConsultants = false;
        this.isfilesMain = false;
        this.isExternalFundMain = false;
        this.isRealEstateInvestmentsMain = false;
        this.isDirectInvestmentMain = false;
        this.isFundInvestmentMain = false;
        this.isContactMain = false;
        this.isPlacementAgentMain = false;  
        this.isPrimeBrokerMain = false;
        this.isHedgeFundsMain = false;
        this.isCompanyMain = false;
        this.isDataTableClipClick = false;
        this.isDeafultGrid = false;       
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;        
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onHedgeFundClick(){
        const element = this.template.querySelector('[data-id="HedgeFund_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.resultText='Hedge Funds';
        this.isHedgeFundsMain = true;
        
        this.isPrivateEquityNewMain = false;
        this.isFundData = false;
        this.isHedgeFundInvestmentsMain = false;
        this.isPrivateEquityInvestmentsMain = false;
        this.isCreditInvestmentMain = false;
        this.isConsultants = false;
        this.isfilesMain = false;
        this.isExternalFundMain = false;
        this.isRealEstateInvestmentsMain = false;
        this.isDirectInvestmentMain = false;
        this.isFundInvestmentMain = false;
        this.isContactMain = false;
        this.isPlacementAgentMain = false;  
        this.isPrimeBrokerMain = false;
        this.isPrivateEquityMain = false;
        this.isCompanyMain = false;
        this.isDataTableClipClick = false;
        this.isDeafultGrid = false;       
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;        
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }
    
    

    onContactClick(){
        const element = this.template.querySelector('[data-id="contact_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.resultText='Contacts'; 
        this.isContactMain = true;
        
        this.isPrivateEquityNewMain = false;
        this.isFundData = false;
        this.isHedgeFundInvestmentsMain = false;
        this.isPrivateEquityInvestmentsMain = false;
        this.isCreditInvestmentMain = false;
        this.isConsultants = false;
        this.isfilesMain = false;
        this.isExternalFundMain = false;
        this.isRealEstateInvestmentsMain = false;
        this.isDirectInvestmentMain = false;
        this.isFundInvestmentMain = false;
        this.isPlacementAgentMain = false;
        this.isPrimeBrokerMain = false;       
        this.isCompanyMain = false;
        this.isHedgeFundsMain = false;
        this.isPrivateEquityMain = false;
        this.isDataTableClipClick = false;
        this.isDeafultGrid = false;       
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;        
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }
    

    onFundInvestmentsClick(){
        const element = this.template.querySelector('[data-id="FundInvestments_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.resultText='Fund Investment'; 
        this.isFundInvestmentMain = true;
        
        this.isPrivateEquityNewMain = false;
        this.isFundData = false;
        this.isHedgeFundInvestmentsMain = false;
        this.isPrivateEquityInvestmentsMain = false;
        this.isCreditInvestmentMain = false;
        this.isConsultants = false;
        this.isfilesMain = false;
        this.isExternalFundMain = false;
        this.isRealEstateInvestmentsMain = false;
        this.isDirectInvestmentMain = false;
        this.isContactMain = false;
        this.isPlacementAgentMain = false;
        this.isPrimeBrokerMain = false;       
        this.isCompanyMain = false;
        this.isHedgeFundsMain = false;
        this.isPrivateEquityMain = false;
        this.isDataTableClipClick = false;
        this.isDeafultGrid = false;       
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;        
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    
    ondirectInvestmentsClick(){
        const element = this.template.querySelector('[data-id="directInvestments_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.resultText='Direct Investment'; 
        this.isDirectInvestmentMain = true;
        
        this.isPrivateEquityNewMain = false;
        this.isHedgeFundInvestmentsMain = false;
        this.isPrivateEquityInvestmentsMain = false;
        this.isCreditInvestmentMain = false;
        this.isConsultants = false;
        this.isfilesMain = false;
        this.isExternalFundMain = false;
        this.isRealEstateInvestmentsMain = false;
        this.isFundInvestmentMain = false;
        this.isContactMain = false;
        this.isPlacementAgentMain = false;
        this.isPrimeBrokerMain = false;       
        this.isCompanyMain = false;
        this.isHedgeFundsMain = false;
        this.isPrivateEquityMain = false;
        this.isDataTableClipClick = false;
        this.isDeafultGrid = false;       
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;        
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    //Need to be Remove - 10-10-2024
    // onRealEstateInvestmentsClick(){
    //     const element = this.template.querySelector('[data-id="RealEstateInvestments_id"]');
    //     const element1 = this.template.querySelector('[data-id="all_id"]');
    //     element1.classList.remove("slds-is-active");
    //     element.classList.add("slds-is-active");

    //     this.resultText='Fund Investment'; 
    //     this.isFundInvestmentMain = false;
    //     this.isHedgeFundInvestmentsMain = false;
    //     this.isPrivateEquityInvestmentsMain = false;
    //     this.isConsultants = false;
    //     this.isfilesMain = false;
    //     this.isExternalFundMain = false;
    //     this.isRealEstateInvestmentsMain = true;
    //     this.isCreditInvestmentMain = false;
    //     this.isDirectInvestmentMain = false;
    //     this.isContactMain = false;
    //     this.isPlacementAgentMain = false;
    //     this.isPrimeBrokerMain = false;       
    //     this.isCompanyMain = false;
    //     this.isHedgeFundsMain = false;
    //     this.isPrivateEquityMain = false;
    //     this.isDataTableClipClick = false;
    //     this.isDeafultGrid = false;       
    //     this.isPreviewIamge = false;
    //     this.chckBoxAdvisor = true;
    //     this.cancelSave = false;
    //     this.addDisableinter = true;        
    //     const scrollOptions = {top: 0};
    //     window.scrollTo(scrollOptions);
    // }

   
    //Need to be Remove - 10-10-2024
    // onExternalFundsClick(){
    //     const element = this.template.querySelector('[data-id="ExternalFunds_id"]');
    //     const element1 = this.template.querySelector('[data-id="all_id"]');
    //     element1.classList.remove("slds-is-active");
    //     element.classList.add("slds-is-active");

    //     this.resultText='Fund Investment'; 
    //     this.isExternalFundMain = true;
    //     this.isFundInvestmentMain = false;
    //     this.isHedgeFundInvestmentsMain = false;
    //     this.isPrivateEquityInvestmentsMain = false;
    //     this.isConsultants = false;
    //     this.isfilesMain = false;        
    //     this.isRealEstateInvestmentsMain = false;
    //     this.isCreditInvestmentMain = false;
    //     this.isDirectInvestmentMain = false;
    //     this.isContactMain = false;
    //     this.isPlacementAgentMain = false;
    //     this.isPrimeBrokerMain = false;       
    //     this.isCompanyMain = false;
    //     this.isHedgeFundsMain = false;
    //     this.isPrivateEquityMain = false;
    //     this.isDataTableClipClick = false;
    //     this.isDeafultGrid = false;       
    //     this.isPreviewIamge = false;
    //     this.chckBoxAdvisor = true;
    //     this.cancelSave = false;
    //     this.addDisableinter = true;        
    //     const scrollOptions = {top: 0};
    //     window.scrollTo(scrollOptions);
    // }

    onFilesClick(){
        const element = this.template.querySelector('[data-id="Files_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.resultText='Files';
        this.isfilesMain = true;
        
        this.isPrivateEquityNewMain = false;
        this.isFundData = false;
        this.isHedgeFundInvestmentsMain = false;
        this.isPrivateEquityInvestmentsMain = false;
        this.isCreditInvestmentMain = false;
        this.isConsultants = false;
        this.isExternalFundMain = false;
        this.isRealEstateInvestmentsMain = false;
        this.isDirectInvestmentMain = false;
        this.isFundInvestmentMain = false;
        this.isContactMain = false;
        this.isPlacementAgentMain = false;
        this.isPrimeBrokerMain = false;       
        this.isCompanyMain = false;
        this.isHedgeFundsMain = false;
        this.isPrivateEquityMain = false;
        this.isDataTableClipClick = false;
        this.isDeafultGrid = false;       
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;        
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onConsultantsClick(){
        const element = this.template.querySelector('[data-id="consultants_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.resultText='Consultants';
        this.isFundData = false;
        
        this.isConsultants = true;
        this.isPrivateEquityNewMain = false;
        this.isHedgeFundInvestmentsMain = false;
        this.isPrivateEquityInvestmentsMain = false;
        this.isCreditInvestmentMain = false;
        this.isfilesMain = false;
        this.isExternalFundMain = false;
        this.isRealEstateInvestmentsMain = false;
        this.isDirectInvestmentMain = false;
        this.isFundInvestmentMain = false;
        this.isContactMain = false;
        this.isPlacementAgentMain = false;
        this.isPrimeBrokerMain = false;       
        this.isCompanyMain = false;
        this.isHedgeFundsMain = false;
        this.isPrivateEquityMain = false;
        this.isDataTableClipClick = false;
        this.isDeafultGrid = false;       
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;        
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onPlacementAgentsClick(){
        const element = this.template.querySelector('[data-id="PlacementAgents_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.resultText='Placement Agents';
        this.isPlacementAgentMain = true;
        
        this.isFundData = false;
        this.isPrivateEquityNewMain = false;
        this.isConsultants = false;
        this.isHedgeFundInvestmentsMain = false;
        this.isPrivateEquityInvestmentsMain = false;
        this.isCreditInvestmentMain = false;
        this.isfilesMain = false;
        this.isExternalFundMain = false;
        this.isRealEstateInvestmentsMain = false;
        this.isDirectInvestmentMain = false;
        this.isFundInvestmentMain = false;
        this.isContactMain = false;
        this.isPrimeBrokerMain = false;       
        this.isCompanyMain = false;
        this.isHedgeFundsMain = false;
        this.isPrivateEquityMain = false;
        this.isDataTableClipClick = false;
        this.isDeafultGrid = false;       
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;        
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    onCreditInvestmentsClick(){
        const element = this.template.querySelector('[data-id="CreditInvestments_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.resultText='Credit'; 
        this.isCreditInvestmentMain = true;
        this.isHedgeFundInvestmentsMain = false;
        this.isPrivateEquityInvestmentsMain = false;
        this.isFundInvestmentMain = false;
        this.isConsultants = false;
        this.isfilesMain = false;
        this.isExternalFundMain = false;
        this.isRealEstateInvestmentsMain = false;
        this.isDirectInvestmentMain = false;
        this.isContactMain = false;
        this.isPlacementAgentMain = false;
        this.isPrimeBrokerMain = false;       
        this.isCompanyMain = false;
        this.isHedgeFundsMain = false;
        this.isPrivateEquityMain = false;
        this.isDataTableClipClick = false;
        this.isDeafultGrid = false;       
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;        
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }

    //Need to be Remove - 28-01-2025
    // onPrivateEquityInvestmentsClick(){
    //     const element = this.template.querySelector('[data-id="PrivateEquityInvestments_id"]');
    //     const element1 = this.template.querySelector('[data-id="all_id"]');
    //     element1.classList.remove("slds-is-active");
    //     element.classList.add("slds-is-active");

    //     this.resultText='Private Equity Investments'; 
    //     this.isPrivateEquityInvestmentsMain = true;
    //     this.isHedgeFundInvestmentsMain = false;
    //     this.isCreditInvestmentMain = false;
    //     this.isFundInvestmentMain = false;
    //     this.isConsultants = false;
    //     this.isfilesMain = false;
    //     this.isExternalFundMain = false;
    //     this.isRealEstateInvestmentsMain = false;
    //     this.isDirectInvestmentMain = false;
    //     this.isContactMain = false;
    //     this.isPlacementAgentMain = false;
    //     this.isPrimeBrokerMain = false;       
    //     this.isCompanyMain = false;
    //     this.isHedgeFundsMain = false;
    //     this.isPrivateEquityMain = false;
    //     this.isDataTableClipClick = false;
    //     this.isDeafultGrid = false;       
    //     this.isPreviewIamge = false;
    //     this.chckBoxAdvisor = true;
    //     this.cancelSave = false;
    //     this.addDisableinter = true;        
    //     const scrollOptions = {top: 0};
    //     window.scrollTo(scrollOptions);
    // }

    //Need to be Remove - 10-10-2024
    // onHedgeFundInvestmentsClick(){
    //     const element = this.template.querySelector('[data-id="HedgeFundInvestments_id"]');
    //     const element1 = this.template.querySelector('[data-id="all_id"]');
    //     element1.classList.remove("slds-is-active");
    //     element.classList.add("slds-is-active");

    //     this.resultText='Hedge Fund Investments'; 
    //     this.isHedgeFundInvestmentsMain = true;
    //     this.isPrivateEquityInvestmentsMain = false;
    //     this.isCreditInvestmentMain = false;
    //     this.isFundInvestmentMain = false;
    //     this.isConsultants = false;
    //     this.isfilesMain = false;
    //     this.isExternalFundMain = false;
    //     this.isRealEstateInvestmentsMain = false;
    //     this.isDirectInvestmentMain = false;
    //     this.isContactMain = false;
    //     this.isPlacementAgentMain = false;
    //     this.isPrimeBrokerMain = false;       
    //     this.isCompanyMain = false;
    //     this.isHedgeFundsMain = false;
    //     this.isPrivateEquityMain = false;
    //     this.isDataTableClipClick = false;
    //     this.isDeafultGrid = false;       
    //     this.isPreviewIamge = false;
    //     this.chckBoxAdvisor = true;
    //     this.cancelSave = false;
    //     this.addDisableinter = true;        
    //     const scrollOptions = {top: 0};
    //     window.scrollTo(scrollOptions);
    // }


    onFundClick(){
        const element = this.template.querySelector('[data-id="fund_id"]');
        const element1 = this.template.querySelector('[data-id="all_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");

        this.resultText='Fund';
        this.isFundData = true;
        
        this.isPrivateEquityNewMain = false;
        this.isConsultants = false;
        this.isHedgeFundInvestmentsMain = false;
        this.isPrivateEquityInvestmentsMain = false;
        this.isCreditInvestmentMain = false;
        this.isfilesMain = false;
        this.isExternalFundMain = false;
        this.isRealEstateInvestmentsMain = false;
        this.isDirectInvestmentMain = false;
        this.isFundInvestmentMain = false;
        this.isContactMain = false;
        this.isPlacementAgentMain = false;
        this.isPrimeBrokerMain = false;       
        this.isCompanyMain = false;
        this.isHedgeFundsMain = false;
        this.isPrivateEquityMain = false;
        this.isDataTableClipClick = false;
        this.isDeafultGrid = false;       
        this.isPreviewIamge = false;
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.addDisableinter = true;        
        const scrollOptions = {top: 0};
        window.scrollTo(scrollOptions);
    }
    

    

    chckBoxAdvisor = true;
    cancelSave = false;
    
     //Start - Click on  Cancel Button below  method execute
    backtoOrignaladv(){
        this.chckBoxAdvisor = true;
        this.cancelSave = false;
        this.ClipsClick();
        this.PrivateEquityClick();
        this.HedgeFundsClick();
        this.fundsDataClick();
        this.companyClick();
        this.PrimeBrokerClick();
        this.PlacementAgentClick();
        this.contactClick();
        this.FundInvestmentClick();
        this.DirectInvestmentClick();
        this.RealEstateInvestmentsClick();
        this.ConsultantsClick();
        this.CreditInvestmentsClick();
        this.HedgeFundsInvestmentsClick();
        this.addDisableinter = true;        
    }
     //End - Click on  Cancel Button below  method execute
  
    //Start - Click on Remove Button all below following method execute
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
    PrivateEquityNewClick(){        
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="privateEquityNew_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }
    PrivateEquityClick(){        
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="PrivateEquity_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }
    HedgeFundsClick(){        
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="HedgeFund_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }

    fundsDataClick(){        
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="fund_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }

    companyClick(){        
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="company_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }

    PrimeBrokerClick(){        
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="PrimeBrokers_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }
    PlacementAgentClick(){     
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="PlacementAgents_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }
    contactClick(){     
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="contact_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }
    FundInvestmentClick(){    
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="FundInvestments_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }
    DirectInvestmentClick(){    
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="directInvestments_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }
    RealEstateInvestmentsClick(){    
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="RealEstateInvestments_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }
    ExternalFundClick(){    
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="ExternalFunds_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }
    ConsultantsClick(){    
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="consultants_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }
    CreditInvestmentsClick(){    
        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="CreditInvestments_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  
    }

    PrivateEquityInvestmentsClick(){

        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="PrivateEquityInvestments_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  

    }
    
    HedgeFundsInvestmentsClick(){

        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="HedgeFundInvestments_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  

    }

    FileClick(){

        const element = this.template.querySelector('[data-id="all_id"]');
        const element1 = this.template.querySelector('[data-id="Files_id"]');
        element1.classList.remove("slds-is-active");
        element.classList.add("slds-is-active");
       
            const scrollOptions = {top: 0}
            window.scrollTo(scrollOptions);
            this.onAllClick();
            this.addDisableinter = true;  

    }
    
    //End - Click on Remove Button all below following method execute

    //Start - Click on Minus Round blue icon all below following method execute
    chckBoxComp = true;
    delClips(){
        this.onClipsClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    PENewClick(){
        this.onPrivateEquityNewClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    creditClick(){
        this.onCreditClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    PEClick(){
        this.onPrivateEquityClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    HFClick(){
        this.onHedgeFundClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    FundClick(){
        this.onFundClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    compClick(){
        this.onCompanyClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false; 
    }
    PBClick(){
        this.onPrimeBrokersClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false; 
    }
    PAClick(){
        this.onPlacementAgentsClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    conClick(){
        this.onContactClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    FIClick(){
        this.onFundInvestmentsClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    DIClick(){
        this.ondirectInvestmentsClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    RIClick(){
        this.onRealEstateInvestmentsClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }

    EFClick(){
        this.onExternalFundsClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }

    FClick(){
        this.onFilesClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    CClick(){
        this.onConsultantsClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }

    CIClick(){
        this.onCreditInvestmentsClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }

    PEIClick(){
        this.onPrivateEquityInvestmentsClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }

    HFIClick(){
        this.onHedgeFundInvestmentsClick();
        this.chckBoxAdvisor = false;
        this.cancelSave = true;
        this.addDisableinter = false;
    }
    
    //End - Click on Minus Round blue icon all below following method execute


    handleContactRow(event){
        if(event.detail.action.name==='interactionnameType') {
            const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
            objChild.openModal();
        }
        else if(event.detail.action.name==='lognote'){
            const objChild = this.template.querySelector('c-view-call-popup');
            objChild.openModal();
        }

        /*else if(event.detail.row.entityType==='Renewables Q&A'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(this.recordId);
        }*/

            

        else if(event.detail.row.entityType==='Allianz Liquidity'){
            //alert(event.detail.row.rowID);
            const objChild = this.template.querySelector('c-clip-view-pop-C-L-P');
            objChild.openModal_clips(this.recordId);
        }

        else if(event.detail.row.entityType==='Alex Turner - Pioneering Emerging Market Co-Investments'){
            const objChild = this.template.querySelector('c-clip-view-pop-C-L-P');
            objChild.openModal_clips(this.recordId);
        }

        else if(event.detail.row.entityType==='Blackstone Group – Next-Gen Technology Fund'){
            const objChild = this.template.querySelector('c-clip-view-pop-C-L-P');
            objChild.openModal_clips(this.recordId);
        }

        else if(event.detail.row.entityType==='John Doe - Blackstone’s Debt Revolution'){
            const objChild = this.template.querySelector('c-clip-view-pop-C-L-P');
            objChild.openModal_clips(this.recordId);
        }

        else if(event.detail.row.entityType==='Summary of Key Conversations with Investment Banks'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(this.recordId);
        }

        /*else if(event.detail.row.entityType==='Asia Pacific Petroleum Conference 2022, Singapore'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(this.recordId);
        }*/

        else if(event.detail.row.entityType==='Meeting Prep Research for CleanChoice CEO'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel');
            objChild.openModel_clip(this.recordId);
        }

        else if(event.detail.row.entityType==='Notes from Emerging Tech Conference  in Singapore'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel-C-L-P');
            objChild.openModel_clip(this.recordId);
        }

        else if(event.detail.row.entityType==='Investment Opportunities in Africa'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel-C-L-P');
            objChild.openModel_clip(this.recordId);
        }

        else if(event.detail.row.entityType==='Current Trends for Large PE Funds'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel-C-L-P');
            objChild.openModel_clip(this.recordId);
        }

        else if(event.detail.row.entityType==='Challenges in the PE Industry'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel-C-L-P');
            objChild.openModel_clip(this.recordId);
        }

        else if(event.detail.row.entityType==='Renewable Energy Investment Trends'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel-C-L-P');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='ESG Hedge Fund Benchmarking – Clean Energy'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel-C-L-P');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Co-Investment Strategy in Renewable Energy'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel-C-L-P');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Policy & Regulation Impact on Renewables'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel-C-L-P');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Energy Transition – Key Hedge Fund Moves'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel-C-L-P');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Challenges in the renewables industry'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel-C-L-P');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='CalSTRS Private Equity insights'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel-C-L-P');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Asia Pacific Petroleum Conference 2022, Singapore'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel-C-L-P');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Summary of Key Conversations with Consultants'){
            const objChild = this.template.querySelector('c-clip-view-pop-carousel-C-L-P');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Renewables Q&A'){            
            const objChild = this.template.querySelector('c-clip-view-pop-carousel-C-L-P');
            objChild.openModel_clip(event.detail.row.rowID);
        }

        else if(event.detail.row.entityType==='Cambridge Associates'){  
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: '0018c00002rOTLNAA4',
                    actionName: 'view'
                }
            });
        }

        else if(event.detail.row.entityType==='One Equity Partners'){  
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: '0018c00002q9yZTAAY',
                    actionName: 'view'
                }
            });
        }

        else if(event.detail.row.entityType==='Mvision'){  
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: '0018c00002q9yYMAAY',
                    actionName: 'view'
                }
            });
        }

        else if(event.detail.row.entityType==='OEP Growth Fund VII'){  
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0F8c00000o4SAKEA2',
                    actionName: 'view'
                }
            });
        }

        else if(event.detail.row.entityType==='Vista Equity Partners'){  
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: '0018c00002rOSRTAA4',
                    actionName: 'view'
                }
            });
        }

        else if(event.detail.row.entityType==='Vista Debt Partners III'){  
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0F8c00000o4VZYEA2',
                    actionName: 'view'
                }
            });
        }

        else if(event.detail.row.entityType==='Citadel'){  
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: '0018c00002rOVLBAA4',
                    actionName: 'view'
                }
            });
        }

    }
    handleViewAction(event){
        (event.detail.action.name==='viewall') 
        const scrollOptions = {top: 0}
        window.scrollTo(scrollOptions);
    }

    connectedCallback(){

        if(this.recordId == 'a0p8c000007se6OAAQ' || this.recordId=='a0p8c00000BV0rnAAD'){
            
            this.isDeafultGrid = true;
            this.isESGEnergy = false;
            this.isAdvisorTable = false;
            this.isIntractionCard = true;

            fetch(ESGAllClipsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipDataMain.length >= 1 ? this.clipCount = this.clipDataMain.length : this.clipCount = 0;
                    this.clipData = this.clipDataMain.slice(0, 5);
                });

            fetch(ESGAllCompanyMoz) 
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(data));
                this.companyDataMain.length >= 1 ? this.companyCount = this.companyDataMain.length : this.companyCount = 0;
                this.CompanyData = this.companyDataMain.slice(0, 5);
            });
                
            fetch(ESGAllPrivateEquity2) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityDataMain.length >= 1 ? this.PECount = this.PrivateEquityDataMain.length : this.PECount = 0;
                this.PrivateEquityData = this.PrivateEquityDataMain.slice(0, 5);
            });


            fetch(ESGAllPrivateEquityInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityInvestmentsDataMain.length >= 1 ? this.PEICount = this.PrivateEquityInvestmentsDataMain.length : this.PEICount = 0;
                this.PrivateEquityInvestmentsData = this.PrivateEquityInvestmentsDataMain.slice(0, 5);
            });

            
            fetch(ESGAllFund) 
            .then((res) => res.json())
            .then((data) => {
                this.fundsDataMain = JSON.parse(JSON.stringify(data));
                this.fundsDataMain.length >= 1 ? this.fundCount = this.fundsDataMain.length : this.fundCount = 0;
                this.fundsData = this.fundsDataMain.slice(0, 5);
            });

            fetch(ESGAllHedgeFunds) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsDataMain = JSON.parse(JSON.stringify(data));
                this.HedgeFundsDataMain.length >= 1 ? this.HFCount = this.HedgeFundsDataMain.length : this.HFCount = 0;
                this.HedgeFundsData = this.HedgeFundsDataMain.slice(0, 5);
            });

            fetch(ESGAllPrimeBroker) 
            .then((res) => res.json())
            .then((data) => {
                this.PrimeBrokerDataMain = JSON.parse(JSON.stringify(data));
                this.PrimeBrokerDataMain.length >= 1 ? this.PBCount = this.PrimeBrokerDataMain.length : this.PBCount = 0;
                this.PrimeBrokerData = this.PrimeBrokerDataMain.slice(0, 5);
            });

            fetch(ESGAllPlacementAgent) 
            .then((res) => res.json())
            .then((data) => {
                this.PlacementAgentDataMain = JSON.parse(JSON.stringify(data));
                this.PlacementAgentDataMain.length >= 1 ? this.PACount = this.PlacementAgentDataMain.length : this.PACount = 0;
                this.PlacementAgentData = this.PlacementAgentDataMain.slice(0, 5);
            });

            fetch(ESGAllContactsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 

            fetch(ESGAllFundInvestment) 
            .then((res) => res.json())
            .then((data) => {
                this.FundInvestmentDataMain = JSON.parse(JSON.stringify(data));
                this.FundInvestmentDataMain.length >= 1 ? this.FICount = this.FundInvestmentDataMain.length : this.FICount = 0;
                this.FundInvestmentData = this.FundInvestmentDataMain.slice(0, 5);
            });

            fetch(ESGAllDirectInvestment) 
            .then((res) => res.json())
            .then((data) => {
                this.DirectInvestmentDataMain = JSON.parse(JSON.stringify(data));
                this.DirectInvestmentDataMain.length >= 1 ? this.DICount = this.DirectInvestmentDataMain.length : this.DICount = 0;
                this.DirectInvestmentData = this.DirectInvestmentDataMain.slice(0, 5);
            });

            fetch(ESGAllHedgeFundInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.HedgeFundsInvestmentsDataMain.length >= 1 ? this.HFICount = this.HedgeFundsInvestmentsDataMain.length : this.HFICount = 0;
                this.HedgeFundsInvestmentsData = this.HedgeFundsInvestmentsDataMain.slice(0, 5);
            });

            fetch(ESGAllRealEstateInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.RealEstateInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.RealEstateInvestmentsDataMain.length >= 1 ? this.RICount = this.RealEstateInvestmentsDataMain.length : this.RICount = 0;
                this.RealEstateInvestmentsData = this.RealEstateInvestmentsDataMain.slice(0, 5);
            });

            fetch(ESGAllCreditInvestment) 
            .then((res) => res.json())
            .then((data) => {
                this.CreditInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.CreditInvestmentsDataMain.length >= 1 ? this.CICount = this.CreditInvestmentsDataMain.length : this.CICount = 0;
                
                this.CreditInvestmentsData = this.CreditInvestmentsDataMain.slice(0, 5);
            });

            fetch(ESGAllExternalFund) 
            .then((res) => res.json())
            .then((data) => {
                this.ExternalFundDataMain = JSON.parse(JSON.stringify(data));
                this.ExternalFundDataMain.length >= 1 ? this.EFCount = this.ExternalFundDataMain.length : this.EFCount = 0;
                this.ExternalFundData = this.ExternalFundDataMain.slice(0, 5);
            });            

            fetch(ESGAllFiles) 
            .then((res) => res.json())
            .then((data) => {
                this.FilesDataMain = JSON.parse(JSON.stringify(data));
                this.FilesDataMain.length >= 1 ? this.FCount = this.FilesDataMain.length : this.FCount = 0;
                this.FilesData = this.FilesDataMain.slice(0, 5);
            });

            fetch(ESGAllConsultants) 
            .then((res) => res.json())
            .then((data) => {
                this.ConsultantsDataMain = JSON.parse(JSON.stringify(data));
                this.ConsultantsDataMain.length >= 1 ? this.ConsultantsCount = this.ConsultantsDataMain.length : this.ConsultantsCount = 0;
                this.ConsultantsData = this.ConsultantsDataMain.slice(0, 5);
            });

        }

        else if(this.recordId == 'a0p8c00000CCw5NAAT'){
            helper.LondonFundManagers(this);          
        }

        else if(this.recordId == 'a0p8c00000CCjX5AAL'){
            helper.TopCoInvestmentFunds(this);          
        }

        else if(this.recordId == 'a0p8c00000CCjV5AAL'){
            helper.FundWatchlist(this);
          
        }

        else if(this.recordId=='a0p8c000007rmmsAAA'){
            
            this.isDeafultGrid = true;
            this.isESGEnergy = false;
            this.isAdvisorTable = false;
            this.isIntractionCard = false;
            this.isIntractionCardCLP = true;

            fetch(ESGAllClipsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipDataMain.length >= 1 ? this.clipCount = this.clipDataMain.length : this.clipCount = 0;
                    this.clipData = this.clipDataMain.slice(0, 5);
                });

            fetch(ESGAllCompanyMoz) 
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(data));
                this.companyDataMain.length >= 1 ? this.companyCount = this.companyDataMain.length : this.companyCount = 0;
                this.CompanyData = this.companyDataMain.slice(0, 5);
            });

            fetch(ESGAllFund) 
            .then((res) => res.json())
            .then((data) => {
                this.fundsDataMain = JSON.parse(JSON.stringify(data));
                this.fundsDataMain.length >= 1 ? this.fundCount = this.fundsDataMain.length : this.fundCount = 0;
                this.fundsData = this.fundsDataMain.slice(0, 5);
            });
                
            fetch(ESGAllPrivateEquity2) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityDataMain.length >= 1 ? this.PECount = this.PrivateEquityDataMain.length : this.PECount = 0;
                this.PrivateEquityData = this.PrivateEquityDataMain.slice(0, 5);
            });


            fetch(ESGAllPrivateEquityInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityInvestmentsDataMain.length >= 1 ? this.PEICount = this.PrivateEquityInvestmentsDataMain.length : this.PEICount = 0;
                this.PrivateEquityInvestmentsData = this.PrivateEquityInvestmentsDataMain.slice(0, 5);
            });

            
           

            fetch(ESGAllHedgeFunds) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsDataMain = JSON.parse(JSON.stringify(data));
                this.HedgeFundsDataMain.length >= 1 ? this.HFCount = this.HedgeFundsDataMain.length : this.HFCount = 0;
                this.HedgeFundsData = this.HedgeFundsDataMain.slice(0, 5);
            });

            fetch(ESGAllPrimeBroker) 
            .then((res) => res.json())
            .then((data) => {
                this.PrimeBrokerDataMain = JSON.parse(JSON.stringify(data));
                this.PrimeBrokerDataMain.length >= 1 ? this.PBCount = this.PrimeBrokerDataMain.length : this.PBCount = 0;
                this.PrimeBrokerData = this.PrimeBrokerDataMain.slice(0, 5);
            });

            fetch(ESGAllPlacementAgent) 
            .then((res) => res.json())
            .then((data) => {
                this.PlacementAgentDataMain = JSON.parse(JSON.stringify(data));
                this.PlacementAgentDataMain.length >= 1 ? this.PACount = this.PlacementAgentDataMain.length : this.PACount = 0;
                this.PlacementAgentData = this.PlacementAgentDataMain.slice(0, 5);
            });

            fetch(ESGAllContactsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 

            fetch(ESGAllFundInvestment) 
            .then((res) => res.json())
            .then((data) => {
                this.FundInvestmentDataMain = JSON.parse(JSON.stringify(data));
                this.FundInvestmentDataMain.length >= 1 ? this.FICount = this.FundInvestmentDataMain.length : this.FICount = 0;
                this.FundInvestmentData = this.FundInvestmentDataMain.slice(0, 5);
            });

            fetch(ESGAllDirectInvestment) 
            .then((res) => res.json())
            .then((data) => {
                this.DirectInvestmentDataMain = JSON.parse(JSON.stringify(data));
                this.DirectInvestmentDataMain.length >= 1 ? this.DICount = this.DirectInvestmentDataMain.length : this.DICount = 0;
                this.DirectInvestmentData = this.DirectInvestmentDataMain.slice(0, 5);
            });

            fetch(ESGAllHedgeFundInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.HedgeFundsInvestmentsDataMain.length >= 1 ? this.HFICount = this.HedgeFundsInvestmentsDataMain.length : this.HFICount = 0;
                this.HedgeFundsInvestmentsData = this.HedgeFundsInvestmentsDataMain.slice(0, 5);
            });

            fetch(ESGAllRealEstateInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.RealEstateInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.RealEstateInvestmentsDataMain.length >= 1 ? this.RICount = this.RealEstateInvestmentsDataMain.length : this.RICount = 0;
                this.RealEstateInvestmentsData = this.RealEstateInvestmentsDataMain.slice(0, 5);
            });

            fetch(ESGAllCreditInvestment) 
            .then((res) => res.json())
            .then((data) => {
                this.CreditInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.CreditInvestmentsDataMain.length >= 1 ? this.CICount = this.CreditInvestmentsDataMain.length : this.CICount = 0;
                
                this.CreditInvestmentsData = this.CreditInvestmentsDataMain.slice(0, 5);
            });

            fetch(ESGAllExternalFund) 
            .then((res) => res.json())
            .then((data) => {
                this.ExternalFundDataMain = JSON.parse(JSON.stringify(data));
                this.ExternalFundDataMain.length >= 1 ? this.EFCount = this.ExternalFundDataMain.length : this.EFCount = 0;
                this.ExternalFundData = this.ExternalFundDataMain.slice(0, 5);
            });            

            fetch(ESGAllFiles) 
            .then((res) => res.json())
            .then((data) => {
                this.FilesDataMain = JSON.parse(JSON.stringify(data));
                this.FilesDataMain.length >= 1 ? this.FCount = this.FilesDataMain.length : this.FCount = 0;
                this.FilesData = this.FilesDataMain.slice(0, 5);
            });

            fetch(ESGAllConsultantsCLP2) 
            .then((res) => res.json())
            .then((data) => {
                this.ConsultantsDataMain = JSON.parse(JSON.stringify(data));
                this.ConsultantsDataMain.length >= 1 ? this.ConsultantsCount = this.ConsultantsDataMain.length : this.ConsultantsCount = 0;
                this.ConsultantsData = this.ConsultantsDataMain.slice(0, 5);
            });

        }


        else if(this.recordId=='a0p8c00000Bd9oGAAR' || this.recordId=='a0pKa00000bguEWIAY'){
            
            this.isDeafultGrid = true;
            this.isESGEnergy = false;
            this.isAdvisorTable = false;
            this.isIntractionCard = false;
            this.isIntractionCardCLP = true;

            fetch(SRPFHAllClipsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipDataMain.length >= 1 ? this.clipCount = this.clipDataMain.length : this.clipCount = 0;
                    this.clipData = this.clipDataMain.slice(0, 5);
                });

            fetch(ESGAllCompanyMoz) 
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(data));
                this.companyDataMain.length >= 1 ? this.companyCount = this.companyDataMain.length : this.companyCount = 0;
                this.CompanyData = this.companyDataMain.slice(0, 5);
            });

            fetch(ESGAllFund) 
            .then((res) => res.json())
            .then((data) => {
                this.fundsDataMain = JSON.parse(JSON.stringify(data));
                this.fundsDataMain.length >= 1 ? this.fundCount = this.fundsDataMain.length : this.fundCount = 0;
                this.fundsData = this.fundsDataMain.slice(0, 5);
            });
                
            fetch(SRPFHAllPrivateEquity) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityDataMain.length >= 1 ? this.PECount = this.PrivateEquityDataMain.length : this.PECount = 0;
                this.PrivateEquityData = this.PrivateEquityDataMain.slice(0, 5);
            });


            fetch(ESGAllPrivateEquityInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityInvestmentsDataMain.length >= 1 ? this.PEICount = this.PrivateEquityInvestmentsDataMain.length : this.PEICount = 0;
                this.PrivateEquityInvestmentsData = this.PrivateEquityInvestmentsDataMain.slice(0, 5);
            });

            
           

            fetch(ESGAllHedgeFunds) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsDataMain = JSON.parse(JSON.stringify(0));
                this.HedgeFundsDataMain.length >= 1 ? this.HFCount = this.HedgeFundsDataMain.length : this.HFCount = 0;
                this.HedgeFundsData = this.HedgeFundsDataMain.slice(0, 5);
            });

            fetch(ESGAllPrimeBroker) 
            .then((res) => res.json())
            .then((data) => {
                this.PrimeBrokerDataMain = JSON.parse(JSON.stringify(data));
                this.PrimeBrokerDataMain.length >= 1 ? this.PBCount = this.PrimeBrokerDataMain.length : this.PBCount = 0;
                this.PrimeBrokerData = this.PrimeBrokerDataMain.slice(0, 5);
            });

            fetch(ESGAllPlacementAgent) 
            .then((res) => res.json())
            .then((data) => {
                this.PlacementAgentDataMain = JSON.parse(JSON.stringify(data));
                this.PlacementAgentDataMain.length >= 1 ? this.PACount = this.PlacementAgentDataMain.length : this.PACount = 0;
                this.PlacementAgentData = this.PlacementAgentDataMain.slice(0, 5);
            });

            fetch(ESGAllContactsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 

            fetch(ESGAllFundInvestment) 
            .then((res) => res.json())
            .then((data) => {
                this.FundInvestmentDataMain = JSON.parse(JSON.stringify(data));
                this.FundInvestmentDataMain.length >= 1 ? this.FICount = this.FundInvestmentDataMain.length : this.FICount = 0;
                this.FundInvestmentData = this.FundInvestmentDataMain.slice(0, 5);
            });

            fetch(ESGAllDirectInvestment) 
            .then((res) => res.json())
            .then((data) => {
                this.DirectInvestmentDataMain = JSON.parse(JSON.stringify(data));
                this.DirectInvestmentDataMain.length >= 1 ? this.DICount = this.DirectInvestmentDataMain.length : this.DICount = 0;
                this.DirectInvestmentData = this.DirectInvestmentDataMain.slice(0, 5);
            });

            fetch(ESGAllHedgeFundInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.HedgeFundsInvestmentsDataMain.length >= 1 ? this.HFICount = this.HedgeFundsInvestmentsDataMain.length : this.HFICount = 0;
                this.HedgeFundsInvestmentsData = this.HedgeFundsInvestmentsDataMain.slice(0, 5);
            });

            fetch(ESGAllRealEstateInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.RealEstateInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.RealEstateInvestmentsDataMain.length >= 1 ? this.RICount = this.RealEstateInvestmentsDataMain.length : this.RICount = 0;
                this.RealEstateInvestmentsData = this.RealEstateInvestmentsDataMain.slice(0, 5);
            });

            fetch(ESGAllCreditInvestment) 
            .then((res) => res.json())
            .then((data) => {
                this.CreditInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.CreditInvestmentsDataMain.length >= 1 ? this.CICount = this.CreditInvestmentsDataMain.length : this.CICount = 0;
                
                this.CreditInvestmentsData = this.CreditInvestmentsDataMain.slice(0, 5);
            });

            fetch(ESGAllExternalFund) 
            .then((res) => res.json())
            .then((data) => {
                this.ExternalFundDataMain = JSON.parse(JSON.stringify(data));
                this.ExternalFundDataMain.length >= 1 ? this.EFCount = this.ExternalFundDataMain.length : this.EFCount = 0;
                this.ExternalFundData = this.ExternalFundDataMain.slice(0, 5);
            });            

            fetch(ESGAllFiles) 
            .then((res) => res.json())
            .then((data) => {
                this.FilesDataMain = JSON.parse(JSON.stringify(data));
                this.FilesDataMain.length >= 1 ? this.FCount = this.FilesDataMain.length : this.FCount = 0;
                this.FilesData = this.FilesDataMain.slice(0, 5);
            });

            fetch(ESGAllConsultantsCLP2) 
            .then((res) => res.json())
            .then((data) => {
                this.ConsultantsDataMain = JSON.parse(JSON.stringify(data));
                this.ConsultantsDataMain.length >= 1 ? this.ConsultantsCount = this.ConsultantsDataMain.length : this.ConsultantsCount = 0;
                this.ConsultantsData = this.ConsultantsDataMain.slice(0, 5);
            });

        }

        // Anuradha's code starts here
        else if(this.recordId=='a0p8c00000B7CcYAAV'){
            
            this.isDeafultGrid = true;
            this.isESGEnergy = false;
            this.isAdvisorTable = false;
            this.isIntractionCard = true;

            fetch(ESGAllClipsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipDataMain.length >= 1 ? this.clipCount = this.clipDataMain.length : this.clipCount = 0;
                    this.clipData = this.clipDataMain.slice(0, 5);
                });

            fetch(ESGAllCompanyMoz) 
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(data));
                this.companyDataMain.length >= 1 ? this.companyCount = this.companyDataMain.length : this.companyCount = 0;
                this.CompanyData = this.companyDataMain.slice(0, 5);
            });

            fetch(ESGAllFund) 
            .then((res) => res.json())
            .then((data) => {
                this.fundsDataMain = JSON.parse(JSON.stringify(data));
                this.fundsDataMain.length >= 1 ? this.fundCount = this.fundsDataMain.length : this.fundCount = 0;
                this.fundsData = this.fundsDataMain.slice(0, 5);
            });
                
            fetch(ESGAllPrivateEquity2) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityDataMain.length >= 1 ? this.PECount = this.PrivateEquityDataMain.length : this.PECount = 0;
                this.PrivateEquityData = this.PrivateEquityDataMain.slice(0, 5);
            });


            fetch(ESGAllPrivateEquityInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityInvestmentsDataMain.length >= 1 ? this.PEICount = this.PrivateEquityInvestmentsDataMain.length : this.PEICount = 0;
                this.PrivateEquityInvestmentsData = this.PrivateEquityInvestmentsDataMain.slice(0, 5);
            });

            
           

            fetch(ESGAllHedgeFunds) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsDataMain = JSON.parse(JSON.stringify(data));
                this.HedgeFundsDataMain.length >= 1 ? this.HFCount = this.HedgeFundsDataMain.length : this.HFCount = 0;
                this.HedgeFundsData = this.HedgeFundsDataMain.slice(0, 5);
            });

            fetch(ESGAllPrimeBroker) 
            .then((res) => res.json())
            .then((data) => {
                this.PrimeBrokerDataMain = JSON.parse(JSON.stringify(data));
                this.PrimeBrokerDataMain.length >= 1 ? this.PBCount = this.PrimeBrokerDataMain.length : this.PBCount = 0;
                this.PrimeBrokerData = this.PrimeBrokerDataMain.slice(0, 5);
            });

            fetch(ESGAllPlacementAgent) 
            .then((res) => res.json())
            .then((data) => {
                this.PlacementAgentDataMain = JSON.parse(JSON.stringify(data));
                this.PlacementAgentDataMain.length >= 1 ? this.PACount = this.PlacementAgentDataMain.length : this.PACount = 0;
                this.PlacementAgentData = this.PlacementAgentDataMain.slice(0, 5);
            });

            fetch(ESGAllContactsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 

            fetch(ESGAllFundInvestment) 
            .then((res) => res.json())
            .then((data) => {
                this.FundInvestmentDataMain = JSON.parse(JSON.stringify(data));
                this.FundInvestmentDataMain.length >= 1 ? this.FICount = this.FundInvestmentDataMain.length : this.FICount = 0;
                this.FundInvestmentData = this.FundInvestmentDataMain.slice(0, 5);
            });

            fetch(ESGAllDirectInvestment) 
            .then((res) => res.json())
            .then((data) => {
                this.DirectInvestmentDataMain = JSON.parse(JSON.stringify(data));
                this.DirectInvestmentDataMain.length >= 1 ? this.DICount = this.DirectInvestmentDataMain.length : this.DICount = 0;
                this.DirectInvestmentData = this.DirectInvestmentDataMain.slice(0, 5);
            });

            fetch(ESGAllHedgeFundInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.HedgeFundsInvestmentsDataMain.length >= 1 ? this.HFICount = this.HedgeFundsInvestmentsDataMain.length : this.HFICount = 0;
                this.HedgeFundsInvestmentsData = this.HedgeFundsInvestmentsDataMain.slice(0, 5);
            });

            fetch(ESGAllRealEstateInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.RealEstateInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.RealEstateInvestmentsDataMain.length >= 1 ? this.RICount = this.RealEstateInvestmentsDataMain.length : this.RICount = 0;
                this.RealEstateInvestmentsData = this.RealEstateInvestmentsDataMain.slice(0, 5);
            });

            fetch(ESGAllCreditInvestment) 
            .then((res) => res.json())
            .then((data) => {
                this.CreditInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.CreditInvestmentsDataMain.length >= 1 ? this.CICount = this.CreditInvestmentsDataMain.length : this.CICount = 0;
                
                this.CreditInvestmentsData = this.CreditInvestmentsDataMain.slice(0, 5);
            });

            fetch(ESGAllExternalFund) 
            .then((res) => res.json())
            .then((data) => {
                this.ExternalFundDataMain = JSON.parse(JSON.stringify(data));
                this.ExternalFundDataMain.length >= 1 ? this.EFCount = this.ExternalFundDataMain.length : this.EFCount = 0;
                this.ExternalFundData = this.ExternalFundDataMain.slice(0, 5);
            });            

            fetch(ESGAllFiles) 
            .then((res) => res.json())
            .then((data) => {
                this.FilesDataMain = JSON.parse(JSON.stringify(data));
                this.FilesDataMain.length >= 1 ? this.FCount = this.FilesDataMain.length : this.FCount = 0;
                this.FilesData = this.FilesDataMain.slice(0, 5);
            });

            fetch(ESGAllConsultants) 
            .then((res) => res.json())
            .then((data) => {
                this.ConsultantsDataMain = JSON.parse(JSON.stringify(data));
                this.ConsultantsDataMain.length >= 1 ? this.ConsultantsCount = this.ConsultantsDataMain.length : this.ConsultantsCount = 0;
                this.ConsultantsData = this.ConsultantsDataMain.slice(0, 5);
            });

        }
        // Anuradha's code ends here
        

        else if(this.recordId=='a0p8c000007sgM2AAI'){
            this.isDeafultGrid = true;
            this.isESGEnergy = true;
            this.isAdvisorTable = false;
            this.isIntractionCard = true;

            fetch(ESGAllClipsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipDataMain.length >= 1 ? this.clipCount = this.clipDataMain.length : this.clipCount = 0;
                    this.clipData = this.clipDataMain.slice(0, 5);
                });

            fetch(ESGAllCompanyMoz) 
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(data));
                this.companyDataMain.length >= 1 ? this.companyCount = this.companyDataMain.length : this.companyCount = 0;
                this.CompanyData = this.companyDataMain.slice(0, 5);
            });

            fetch(ESGAllFund) 
            .then((res) => res.json())
            .then((data) => {
                this.fundsDataMain = JSON.parse(JSON.stringify(data));
                this.fundsDataMain.length >= 1 ? this.fundCount = this.fundsDataMain.length : this.fundCount = 0;
                this.fundsData = this.fundsDataMain.slice(0, 5);
            });
                
            fetch(ESGAllPrivateEquity2) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityDataMain.length >= 1 ? this.PECount = this.PrivateEquityDataMain.length : this.PECount = 0;
                this.PrivateEquityData = this.PrivateEquityDataMain.slice(0, 5);
            });


            fetch(ESGAllPrivateEquityInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityInvestmentsDataMain.length >= 1 ? this.PEICount = this.PrivateEquityInvestmentsDataMain.length : this.PEICount = 0;
                this.PrivateEquityInvestmentsData = this.PrivateEquityInvestmentsDataMain.slice(0, 5);
            });

            
           

            fetch(ESGAllHedgeFunds) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsDataMain = JSON.parse(JSON.stringify(data));
                this.HedgeFundsDataMain.length >= 1 ? this.HFCount = this.HedgeFundsDataMain.length : this.HFCount = 0;
                this.HedgeFundsData = this.HedgeFundsDataMain.slice(0, 5);
            });

            fetch(ESGAllPrimeBroker) 
            .then((res) => res.json())
            .then((data) => {
                this.PrimeBrokerDataMain = JSON.parse(JSON.stringify(data));
                this.PrimeBrokerDataMain.length >= 1 ? this.PBCount = this.PrimeBrokerDataMain.length : this.PBCount = 0;
                this.PrimeBrokerData = this.PrimeBrokerDataMain.slice(0, 5);
            });

            fetch(ESGAllPlacementAgent) 
            .then((res) => res.json())
            .then((data) => {
                this.PlacementAgentDataMain = JSON.parse(JSON.stringify(data));
                this.PlacementAgentDataMain.length >= 1 ? this.PACount = this.PlacementAgentDataMain.length : this.PACount = 0;
                this.PlacementAgentData = this.PlacementAgentDataMain.slice(0, 5);
            });

            fetch(ESGAllContactsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 

            fetch(ESGAllFundInvestment) 
            .then((res) => res.json())
            .then((data) => {
                this.FundInvestmentDataMain = JSON.parse(JSON.stringify(data));
                this.FundInvestmentDataMain.length >= 1 ? this.FICount = this.FundInvestmentDataMain.length : this.FICount = 0;
                this.FundInvestmentData = this.FundInvestmentDataMain.slice(0, 5);
            });

            fetch(ESGAllDirectInvestment) 
            .then((res) => res.json())
            .then((data) => {
                this.DirectInvestmentDataMain = JSON.parse(JSON.stringify(data));
                this.DirectInvestmentDataMain.length >= 1 ? this.DICount = this.DirectInvestmentDataMain.length : this.DICount = 0;
                this.DirectInvestmentData = this.DirectInvestmentDataMain.slice(0, 5);
            });

            fetch(ESGAllHedgeFundInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.HedgeFundsInvestmentsDataMain.length >= 1 ? this.HFICount = this.HedgeFundsInvestmentsDataMain.length : this.HFICount = 0;
                this.HedgeFundsInvestmentsData = this.HedgeFundsInvestmentsDataMain.slice(0, 5);
            });

            fetch(ESGAllRealEstateInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.RealEstateInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.RealEstateInvestmentsDataMain.length >= 1 ? this.RICount = this.RealEstateInvestmentsDataMain.length : this.RICount = 0;
                this.RealEstateInvestmentsData = this.RealEstateInvestmentsDataMain.slice(0, 5);
            });

            fetch(ESGAllCreditInvestment) 
            .then((res) => res.json())
            .then((data) => {
                this.CreditInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.CreditInvestmentsDataMain.length >= 1 ? this.CICount = this.CreditInvestmentsDataMain.length : this.CICount = 0;
                
                this.CreditInvestmentsData = this.CreditInvestmentsDataMain.slice(0, 5);
            });

            fetch(ESGAllExternalFund) 
            .then((res) => res.json())
            .then((data) => {
                this.ExternalFundDataMain = JSON.parse(JSON.stringify(data));
                this.ExternalFundDataMain.length >= 1 ? this.EFCount = this.ExternalFundDataMain.length : this.EFCount = 0;
                this.ExternalFundData = this.ExternalFundDataMain.slice(0, 5);
            });            

            fetch(ESGAllFiles) 
            .then((res) => res.json())
            .then((data) => {
                this.FilesDataMain = JSON.parse(JSON.stringify(data));
                this.FilesDataMain.length >= 1 ? this.FCount = this.FilesDataMain.length : this.FCount = 0;
                this.FilesData = this.FilesDataMain.slice(0, 5);
            });

            fetch(ESGAllConsultants) 
            .then((res) => res.json())
            .then((data) => {
                this.ConsultantsDataMain = JSON.parse(JSON.stringify(data));
                this.ConsultantsDataMain.length >= 1 ? this.ConsultantsCount = this.ConsultantsDataMain.length : this.ConsultantsCount = 0;
                this.ConsultantsData = this.ConsultantsDataMain.slice(0, 5);
            });
        }

        else if(this.recordId=='a0p8c00000BV0buAAD'){
            this.isDeafultGrid = true;
            this.isESGEnergy = false;
            this.isAdvisorTable = false;
            this.isIntractionCard = true;

            fetch(ESGAllClipsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(0));
                    this.clipDataMain.length >= 1 ? this.clipCount = this.clipDataMain.length : this.clipCount = 0;
                    this.clipData = this.clipDataMain.slice(0, 5);
                });

            fetch(Top100AllCompany) 
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(0));
                //this.companyCount = this.companyDataMain.length;
                this.companyDataMain.length >= 1 ? this.companyCount = this.clipDataMain.length : this.companyCount = 0;
                this.CompanyData = this.companyDataMain.slice(0, 5);
            });

            fetch(EMAllConsultants) 
            .then((res) => res.json())
            .then((data) => {
                this.ConsultantsDataMain = JSON.parse(JSON.stringify(0));
                this.ConsultantsDataMain.length >= 1 ? this.ConsultantsCount = this.ConsultantsDataMain.length : this.ConsultantsCount = 0;
                this.ConsultantsData = this.ConsultantsDataMain.slice(0, 5);
            });
                
            fetch(Top100AllPrivateEquity) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityDataMain.length >= 1 ? this.PECount = this.PrivateEquityDataMain.length : this.PECount = 0;
                this.PrivateEquityData = this.PrivateEquityDataMain.slice(0, 5);
            });

            fetch(ESGAllPrivateEquityInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityInvestmentsDataMain = JSON.parse(JSON.stringify(0));
                this.PrivateEquityInvestmentsDataMain.length >= 1 ? this.PEICount = this.PrivateEquityInvestmentsDataMain.length : this.PEICount = 0;
                this.PrivateEquityInvestmentsData = this.PrivateEquityInvestmentsDataMain.slice(0, 5);
            });
           

            fetch(ESGAllHedgeFunds) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsDataMain = JSON.parse(JSON.stringify(0));
                this.HedgeFundsDataMain.length >= 1 ? this.HFCount = this.HedgeFundsDataMain.length : this.HFCount = 0;
                this.HedgeFundsData = this.HedgeFundsDataMain.slice(0, 5);
            });

            fetch(ESGAllPrimeBroker) 
            .then((res) => res.json())
            .then((data) => {
                this.PrimeBrokerDataMain = JSON.parse(JSON.stringify(0));
                this.PrimeBrokerDataMain.length >= 1 ? this.PBCount = this.PrimeBrokerDataMain.length : this.PBCount = 0;
                this.PrimeBrokerData = this.PrimeBrokerDataMain.slice(0, 5);
            });

            fetch(ESGAllPlacementAgent) 
            .then((res) => res.json())
            .then((data) => {
                this.PlacementAgentDataMain = JSON.parse(JSON.stringify(0));
                this.PlacementAgentDataMain.length >= 1 ? this.PACount = this.PlacementAgentDataMain.length : this.PACount = 0;
                this.PlacementAgentData = this.PlacementAgentDataMain.slice(0, 5);
            });

            

                fetch(ESGAllCreditInvestment) 
                .then((res) => res.json())
                .then((data) => {
                    this.CreditInvestmentsDataMain = JSON.parse(JSON.stringify(0));
                    this.CreditInvestmentsDataMain.length >= 1 ? this.CICount = this.CreditInvestmentsDataMain.length : this.CICount = 0;
                    this.CreditInvestmentsData = this.CreditInvestmentsDataMain.slice(0, 5);
                });
    
                fetch(Top100AllDirectInvestment) 
                .then((res) => res.json())
                .then((data) => {
                    this.DirectInvestmentDataMain = JSON.parse(JSON.stringify(0));
                    this.DirectInvestmentDataMain.length >= 1 ? this.DICount = this.DirectInvestmentDataMain.length : this.DICount = 0;
                    this.DirectInvestmentData = this.DirectInvestmentDataMain.slice(0, 5);
                });

                fetch(ESGAllHedgeFundInvestments) 
                .then((res) => res.json())
                .then((data) => {
                    this.HedgeFundsInvestmentsDataMain = JSON.parse(JSON.stringify(0));
                    this.HedgeFundsInvestmentsDataMain.length >= 1 ? this.HFICount = this.HedgeFundsInvestmentsDataMain.length : this.HFICount = 0;
                    this.HedgeFundsInvestmentsData = this.HedgeFundsInvestmentsDataMain.slice(0, 5);
                });
    
                
    
                fetch(ESGAllRealEstateInvestments) 
                .then((res) => res.json())
                .then((data) => {
                    this.RealEstateInvestmentsDataMain = JSON.parse(JSON.stringify(0));
                    this.RealEstateInvestmentsDataMain.length >= 1 ? this.RICount = this.RealEstateInvestmentsDataMain.length : this.RICount = 0;
                    this.RealEstateInvestmentsData = this.RealEstateInvestmentsDataMain.slice(0, 5);
                });
    
                fetch(ESGAllExternalFund) 
                .then((res) => res.json())
                .then((data) => {
                    this.ExternalFundDataMain = JSON.parse(JSON.stringify(0));
                    this.ExternalFundDataMain.length >= 1 ? this.EFCount = this.ExternalFundDataMain.length : this.EFCount = 0;
                    this.ExternalFundData = this.ExternalFundDataMain.slice(0, 5);
                });
    
                fetch(ESGAllFiles) 
                .then((res) => res.json())
                .then((data) => {
                    this.FilesDataMain = JSON.parse(JSON.stringify(0));
                    this.FilesDataMain.length >= 1 ? this.FCount = this.FilesDataMain.length : this.FCount = 0;
                    this.FilesData = this.FilesDataMain.slice(0, 5);
                });

                fetch(ESGAllContactsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 

            

        }

        else if(this.recordId == 'a0p8c00000BufaWAAR'){
            
            this.isDeafultGrid = true;
            this.isESGEnergy = false;
            this.isAdvisorTable = false;
            this.isIntractionCard = true;

            fetch(EMAllClipsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipDataMain.length >= 1 ? this.clipCount = this.clipDataMain.length : this.clipCount = 0;
                    this.clipData = this.clipDataMain.slice(0, 5);
                });

            fetch(ESGAllCompanyMoz) 
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(data));
                this.companyDataMain.length >= 1 ? this.companyCount = this.companyDataMain.length : this.companyCount = 0;
                this.CompanyData = this.companyDataMain.slice(0, 5);
            });
                
            fetch(EMAllPrivateEquity) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityDataMain.length >= 1 ? this.PECount = this.PrivateEquityDataMain.length : this.PECount = 0;
                this.PrivateEquityData = this.PrivateEquityDataMain.slice(0, 5);
            });


            fetch(EMAllPrivateEquityInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityInvestmentsDataMain.length >= 1 ? this.PEICount = this.PrivateEquityInvestmentsDataMain.length : this.PEICount = 0;
                this.PrivateEquityInvestmentsData = this.PrivateEquityInvestmentsDataMain.slice(0, 5);
            });
            
           

            fetch(EMAllHedgeFundsCLP2) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsDataMain = JSON.parse(JSON.stringify(data));
                this.HedgeFundsDataMain.length >= 1 ? this.HFCount = this.HedgeFundsDataMain.length : this.HFCount = 0;
                this.HedgeFundsData = this.HedgeFundsDataMain.slice(0, 5);
            });

            fetch(EMAllPrimeBroker) 
            .then((res) => res.json())
            .then((data) => {
                this.PrimeBrokerDataMain = JSON.parse(JSON.stringify(0));
                this.PrimeBrokerDataMain.length >= 1 ? this.PBCount = this.PrimeBrokerDataMain.length : this.PBCount = 0;
                this.PrimeBrokerData = this.PrimeBrokerDataMain.slice(0, 5);
            });

            fetch(EMAllPlacementAgent) 
            .then((res) => res.json())
            .then((data) => {
                this.PlacementAgentDataMain = JSON.parse(JSON.stringify(data));
                this.PlacementAgentDataMain.length >= 1 ? this.PACount = this.PlacementAgentDataMain.length : this.PACount = 0;
                this.PlacementAgentData = this.PlacementAgentDataMain.slice(0, 5);
            });

            fetch(EMAllContactsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 

            fetch(ESGAllFundInvestment) 
            .then((res) => res.json())
            .then((data) => {
                this.FundInvestmentDataMain = JSON.parse(JSON.stringify(data));
                this.FundInvestmentDataMain.length >= 1 ? this.FICount = this.FundInvestmentDataMain.length : this.FICount = 0;
                this.FundInvestmentData = this.FundInvestmentDataMain.slice(0, 5);
            });

            fetch(EMAllDirectInvestment) 
            .then((res) => res.json())
            .then((data) => {
                this.DirectInvestmentDataMain = JSON.parse(JSON.stringify(data));
                this.DirectInvestmentDataMain.length >= 1 ? this.DICount = this.DirectInvestmentDataMain.length : this.DICount = 0;
                this.DirectInvestmentData = this.DirectInvestmentDataMain.slice(0, 5);
            });

            fetch(EMAllHedgeFundInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.HedgeFundsInvestmentsDataMain.length >= 1 ? this.HFICount = this.HedgeFundsInvestmentsDataMain.length : this.HFICount = 0;
                this.HedgeFundsInvestmentsData = this.HedgeFundsInvestmentsDataMain.slice(0, 5);
            });

            fetch(EMAllRealEstateInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.RealEstateInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.RealEstateInvestmentsDataMain.length >= 1 ? this.RICount = this.RealEstateInvestmentsDataMain.length : this.RICount = 0;
                this.RealEstateInvestmentsData = this.RealEstateInvestmentsDataMain.slice(0, 5);
            });

            fetch(EMCreditInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.CreditInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.CreditInvestmentsDataMain.length >= 1 ? this.CICount = this.CreditInvestmentsDataMain.length : this.CICount = 0;
                
                this.CreditInvestmentsData = this.CreditInvestmentsDataMain.slice(0, 5);
            });

            fetch(EMAllExternalFund) 
            .then((res) => res.json())
            .then((data) => {
                this.ExternalFundDataMain = JSON.parse(JSON.stringify(data));
                this.ExternalFundDataMain.length >= 1 ? this.EFCount = this.ExternalFundDataMain.length : this.EFCount = 0;
                this.ExternalFundData = this.ExternalFundDataMain.slice(0, 5);
            });            

            fetch(EMGAllFiles) 
            .then((res) => res.json())
            .then((data) => {
                this.FilesDataMain = JSON.parse(JSON.stringify(data));
                this.FilesDataMain.length >= 1 ? this.FCount = this.FilesDataMain.length : this.FCount = 0;
                this.FilesData = this.FilesDataMain.slice(0, 5);
            });

            fetch(EMAllConsultants) 
            .then((res) => res.json())
            .then((data) => {
                this.ConsultantsDataMain = JSON.parse(JSON.stringify(data));
                this.ConsultantsDataMain.length >= 1 ? this.ConsultantsCount = this.ConsultantsDataMain.length : this.ConsultantsCount = 0;
                this.ConsultantsData = this.ConsultantsDataMain.slice(0, 5);
            });

            this.columns_Clips = [
                { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
                { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                { label: 'Created By', fieldName: 'createdBy ',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'createdBy' }, tooltip: { fieldName: 'createdBy' }, variant:'base', tooltip: { fieldName: 'createdBy' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                
            ]; 

        
        }

        else if(this.recordId == 'a0p8c00000Bd8ZtAAJ'){
            helper.SuperReturnInternational2025(this);
        }

        else if(this.recordId == 'a0p8c00000BVGeZAAX'){
            
            this.isDeafultGrid = true;
            this.isESGEnergy = false;
            this.isAdvisorTable = false;
            this.isIntractionCardCLP = true;

            fetch(LPFAllClipsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.clipDataMain = JSON.parse(JSON.stringify(data));
                    this.clipDataMain.length >= 1 ? this.clipCount = this.clipDataMain.length : this.clipCount = 0;
                    this.clipData = this.clipDataMain.slice(0, 5);
                });

            fetch(ESGAllCompany) 
            .then((res) => res.json())
            .then((data) => {
                this.companyDataMain = JSON.parse(JSON.stringify(0));
                this.companyDataMain.length >= 1 ? this.companyCount = this.companyDataMain.length : this.companyCount = 0;
                this.CompanyData = this.companyDataMain.slice(0, 5);
            });
                
            fetch(LPFAllPrivateEquity) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityDataMain.length >= 1 ? this.PECount = this.PrivateEquityDataMain.length : this.PECount = 0;
                this.PrivateEquityData = this.PrivateEquityDataMain.slice(0, 5);
            });


            fetch(LPFAllPrivateEquityInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.PrivateEquityInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.PrivateEquityInvestmentsDataMain.length >= 1 ? this.PEICount = this.PrivateEquityInvestmentsDataMain.length : this.PEICount = 0;
                this.PrivateEquityInvestmentsData = this.PrivateEquityInvestmentsDataMain.slice(0, 5);
            });
            
           

            fetch(LPFAllHedgeFundsCLP2) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsDataMain = JSON.parse(JSON.stringify(0));
                this.HedgeFundsDataMain.length >= 1 ? this.HFCount = this.HedgeFundsDataMain.length : this.HFCount = 0;
                this.HedgeFundsData = this.HedgeFundsDataMain.slice(0, 5);
            });

            fetch(EMAllPrimeBroker) 
            .then((res) => res.json())
            .then((data) => {
                this.PrimeBrokerDataMain = JSON.parse(JSON.stringify(data));
                this.PrimeBrokerDataMain.length >= 1 ? this.PBCount = this.PrimeBrokerDataMain.length : this.PBCount = 0;
                this.PrimeBrokerData = this.PrimeBrokerDataMain.slice(0, 5);
            });

            fetch(EMAllPlacementAgent) 
            .then((res) => res.json())
            .then((data) => {
                this.PlacementAgentDataMain = JSON.parse(JSON.stringify(data));
                this.PlacementAgentDataMain.length >= 1 ? this.PACount = this.PlacementAgentDataMain.length : this.PACount = 0;
                this.PlacementAgentData = this.PlacementAgentDataMain.slice(0, 5);
            });

            fetch(LPFAllContactsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    this.contactDataMain = JSON.parse(JSON.stringify(data));
                    this.contactCount = this.contactDataMain.length;
                    this.data_contact = this.contactDataMain.slice(0, 5);
                }); 

            fetch(ESGAllFundInvestment) 
            .then((res) => res.json())
            .then((data) => {
                this.FundInvestmentDataMain = JSON.parse(JSON.stringify(0));
                this.FundInvestmentDataMain.length >= 1 ? this.FICount = this.FundInvestmentDataMain.length : this.FICount = 0;
                this.FundInvestmentData = this.FundInvestmentDataMain.slice(0, 5);
            });

            fetch(EMAllDirectInvestment) 
            .then((res) => res.json())
            .then((data) => {
                this.DirectInvestmentDataMain = JSON.parse(JSON.stringify(0));
                this.DirectInvestmentDataMain.length >= 1 ? this.DICount = this.DirectInvestmentDataMain.length : this.DICount = 0;
                this.DirectInvestmentData = this.DirectInvestmentDataMain.slice(0, 5);
            });

            fetch(LPFAllHedgeFundInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.HedgeFundsInvestmentsDataMain = JSON.parse(JSON.stringify(0));
                this.HedgeFundsInvestmentsDataMain.length >= 1 ? this.HFICount = this.HedgeFundsInvestmentsDataMain.length : this.HFICount = 0;
                this.HedgeFundsInvestmentsData = this.HedgeFundsInvestmentsDataMain.slice(0, 5);
            });

            fetch(LPFAllRealEstateInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.RealEstateInvestmentsDataMain = JSON.parse(JSON.stringify(0));
                this.RealEstateInvestmentsDataMain.length >= 1 ? this.RICount = this.RealEstateInvestmentsDataMain.length : this.RICount = 0;
                this.RealEstateInvestmentsData = this.RealEstateInvestmentsDataMain.slice(0, 5);
            });

            fetch(EMCreditInvestments) 
            .then((res) => res.json())
            .then((data) => {
                this.CreditInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                this.CreditInvestmentsDataMain.length >= 1 ? this.CICount = this.CreditInvestmentsDataMain.length : this.CICount = 0;
                
                this.CreditInvestmentsData = this.CreditInvestmentsDataMain.slice(0, 5);
            });

            fetch(EMAllExternalFund) 
            .then((res) => res.json())
            .then((data) => {
                this.ExternalFundDataMain = JSON.parse(JSON.stringify(data));
                this.ExternalFundDataMain.length >= 1 ? this.EFCount = this.ExternalFundDataMain.length : this.EFCount = 0;
                this.ExternalFundData = this.ExternalFundDataMain.slice(0, 5);
            });            

            fetch(EMGAllFiles) 
            .then((res) => res.json())
            .then((data) => {
                this.FilesDataMain = JSON.parse(JSON.stringify(data));
                this.FilesDataMain.length >= 1 ? this.FCount = this.FilesDataMain.length : this.FCount = 0;
                this.FilesData = this.FilesDataMain.slice(0, 5);
            });

            fetch(EMAllConsultants) 
            .then((res) => res.json())
            .then((data) => {
                this.ConsultantsDataMain = JSON.parse(JSON.stringify(data));
                this.ConsultantsDataMain.length >= 1 ? this.ConsultantsCount = this.ConsultantsDataMain.length : this.ConsultantsCount = 0;
                this.ConsultantsData = this.ConsultantsDataMain.slice(0, 5);
            });

            this.columns_Clips = [
                { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
                { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                { label: 'Created By', fieldName: 'createdBy ',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'createdBy' }, tooltip: { fieldName: 'createdBy' }, variant:'base', tooltip: { fieldName: 'createdBy' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                
            ]; 

        }

        else if(this.recordId == 'a0p8c00000CCjV4AAL'){
            helper.DebtFundManagers(this)
        }

        

    } 
    
    columns_fundsData = [
        { label: 'Deal Name', hideDefaultActions: true,fieldName: 'DealNameUrl', type: 'url',  typeAttributes: {label: {fieldName: 'DealName', }, target: '_blank', tooltip: {fieldName: 'DealName'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        { label: 'Firm Name', fieldName: 'firmNameUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},
        { label: 'Description', fieldName: 'InteractionNoteUrl', type: 'button',hideDefaultActions: true, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'InteractionNoteType',},variant:'base' ,name:'InteractionNoteType', tooltip: {fieldName: 'InteractionNoteType'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},                
    ];

    columns_Clips = [
        { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
        { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
        { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
        
        
    ]; 

    columns_company = [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',type: 'url',hideDefaultActions: true, initialWidth:180,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button', initialWidth:150, hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        { label: 'Interaction Notes', fieldName: 'interactionNotesUrl', type: 'button', initialWidth:663, hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}}, 
        {label: 'Log Notes',type: 'button', hideDefaultActions: true,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},              
    ];

    columns_Consultants = [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',hideDefaultActions: true, type: 'button',  typeAttributes: {label: {fieldName: 'entityType', }, variant: 'base', target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        { label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'url',hideDefaultActions: true, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},                
    ];
    
    columns_PrivateEquity = [
        { label: 'Firm Name', fieldName: 'entityType',hideDefaultActions: true, type: 'button',  typeAttributes: {label: {fieldName: 'entityType', }, variant: 'base', target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        { label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'url',hideDefaultActions: true, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},                
    ];

    columns_PrivateEquityInvestments = [
        { label: 'Deal Name', fieldName: 'entityType',hideDefaultActions: true ,type: 'button',  typeAttributes: {label: {fieldName: 'entityType', }, variant: 'base', target: '_self', tooltip: {fieldName: 'entityType'}}},
        { label: 'Firm Name', fieldName: 'firmNameUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},
        { label: 'Stage', fieldName: 'stage',hideDefaultActions: true, type: 'text',sortable: false,},
        { label: 'Comments', fieldName: 'description', type: 'button',hideDefaultActions: true, sortable: false, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'description',},variant:'base' , tooltip: {fieldName: 'description'}}},
        { label: 'Date Received', fieldName: 'interactiondateURL', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' ,tooltip: {fieldName: 'interactiondateType'}}},
        { label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}}    
    ];

    columns_CreditInvestments = [
        { label: 'Deal Name', fieldName: 'entityType',hideDefaultActions: true ,type: 'button',  typeAttributes: {label: {fieldName: 'entityType', }, variant: 'base', target: '_self', tooltip: {fieldName: 'entityType'}}},
        { label: 'Firm Name', fieldName: 'firmNameUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},
        { label: 'Stage', fieldName: 'stage',hideDefaultActions: true, type: 'text',sortable: false,},
        { label: 'Comments', fieldName: 'description', type: 'button',hideDefaultActions: true, sortable: false, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'description',},variant:'base' , tooltip: {fieldName: 'description'}}},
        { label: 'Date Received', fieldName: 'interactiondateURL', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' ,tooltip: {fieldName: 'interactiondateType'}}},
        { label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}}    
    ];

    columns_HedgeFunds = [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        { label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'url',hideDefaultActions: true, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},                
    ];

    columns_HedgeFundsInvestments = [
        { label: 'Deal Name', fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_self', tooltip: {fieldName: 'entityType'}}},
        { label: 'Firm Name', fieldName: 'firmNameUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},
        { label: 'Stage', fieldName: 'stage',hideDefaultActions: true, type: 'text',sortable: false,},
        { label: 'Comments', fieldName: 'description', type: 'button',hideDefaultActions: true, sortable: false, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'description',},variant:'base' , tooltip: {fieldName: 'description'}}},
        { label: 'Date Received', fieldName: 'interactiondateURL', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' ,tooltip: {fieldName: 'interactiondateType'}}},
        { label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}}    
    ];

    

    columns_contact = [
        { label: 'Contact Name', hideDefaultActions: true,fieldName: 'entityTypeUrl', type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Firm Name', fieldName: 'firmNameUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        { label: 'Interaction  Notes', fieldName: 'InteractionNoteUrl', type: 'button',hideDefaultActions: true, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'InteractionNoteType',},variant:'base' ,name:'InteractionNoteType', tooltip: {fieldName: 'InteractionNoteType'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},                
    ];
    
    

    columns_PrimeBroker = [
        { label: 'Firm Name', fieldName: 'entityTypeUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        { label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'button',hideDefaultActions: true, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},                
    ];
    

    columns_PlacementAgent = [
       
        { label: 'Firm Name', fieldName: 'entityType',hideDefaultActions: true, type: 'button',  typeAttributes: {label: {fieldName: 'entityType', }, variant: 'base', target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        { label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'button',hideDefaultActions: true, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},                
    ];

    columns_FundInvestment = [
        // { label: 'Deal Name', fieldName: 'dealNameUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'dealNameType', }, target: '_blank', tooltip: {fieldName: 'dealNameType'}}},
        // { label: 'Firm Name', fieldName: 'firmNameUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},
        // { label: 'Stage', fieldName: 'stageUrl', type: 'button',hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'stageType',},variant:'base' , tooltip: {fieldName: 'stageType'}}},
        // { label: 'Comments', fieldName: 'comments', type: 'button',hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'commentsType',},variant:'base' ,name:'commentsType', tooltip: {fieldName: 'commentsType'}}},
        // { label: 'Date Received', fieldName: 'dateReceived', type: 'button',hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'dateReceivedType',},variant:'base' ,name:'dateReceivedType', tooltip: {fieldName: 'dateReceivedType'}}},
        // {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},                

        { label: 'Firm Name', fieldName: 'entityType',hideDefaultActions: true, type: 'button',  typeAttributes: {label: {fieldName: 'entityType', }, variant: 'base', target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Relationship Owner', fieldName: 'relationshipOwnerUrl', type: 'button',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'relationshipOwnerType',},variant:'base' , tooltip: {fieldName: 'relationshipOwnerType'}}},
        { label: 'Tier', fieldName: 'addTierUrl', type: 'button',hideDefaultActions: true, initialWidth:60,  cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addTierType',},variant:'base' , tooltip: {fieldName: 'addTierType'}}},
        { label: 'Interaction  Notes', fieldName: 'interactionNotesUrl', type: 'url',hideDefaultActions: true, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'interactionNotesType',},variant:'base' ,name:'interactionNotesType', tooltip: {fieldName: 'interactionNotesType'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},                
    ];

    columns_DirectInvestment = [
        { label: 'Deal Name', fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_self', tooltip: {fieldName: 'entityType'}}},
        { label: 'Firm Name', fieldName: 'firmNameUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},
        { label: 'Stage', fieldName: 'stage',hideDefaultActions: true, type: 'text',sortable: false,},
        { label: 'Comments', fieldName: 'description', type: 'button',hideDefaultActions: true, sortable: false, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'description',},variant:'base' , tooltip: {fieldName: 'description'}}},
        { label: 'Date Received', fieldName: 'interactiondateURL', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' ,tooltip: {fieldName: 'interactiondateType'}}},
        { label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}}    
    ]

    columns_RealEstateInvestments = [
        { label: 'Deal Name', fieldName: 'entityTypeUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'entityType', }, target: '_self', tooltip: {fieldName: 'entityType'}}},
        { label: 'Firm Name', fieldName: 'firmNameUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'firmNameType', }, target: '_blank', tooltip: {fieldName: 'firmNameType'}}},
        { label: 'Stage', fieldName: 'stage',hideDefaultActions: true, type: 'text',sortable: false,},
        { label: 'Comments', fieldName: 'description', type: 'button',hideDefaultActions: true, sortable: false, initialWidth: 400, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'description',},variant:'base' , tooltip: {fieldName: 'description'}}},
        { label: 'Date Received', fieldName: 'interactiondateURL', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'interactiondateType',},variant:'base' ,tooltip: {fieldName: 'interactiondateType'}}},
        { label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}}    
    ]

    columns_ExternalFund = [
        { label: 'Fund Name', fieldName: 'FundNameUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'FundNameType', }, target: '_self', tooltip: {fieldName: 'FundNameType'}}},
        { label: 'General Partner', fieldName: 'GeneralPartnerUrl',hideDefaultActions: true ,type: 'url',  typeAttributes: {label: {fieldName: 'GeneralPartnerType', }, target: '_blank', tooltip: {fieldName: 'GeneralPartnerType'}}},
        { label: 'Status', fieldName: 'status',hideDefaultActions: true, type: 'text',sortable: false,},
        { label: 'Vintage Year', fieldName: 'vintageYear', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'vintageYear',},variant:'base' , tooltip: {fieldName: 'vintageYear'}}},
        { label: 'Fund Description', fieldName: 'description', type: 'button', initialWidth: 400, hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'description',},variant:'base' ,tooltip: {fieldName: 'description'}}},
        { label: 'Date received', fieldName: 'datereceived', type: 'button', hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'datereceived',},variant:'base' ,tooltip: {fieldName: 'datereceived'}}},
        { label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}}    
    ]

    columns_Files = [
        { label: 'Name', fieldName: 'entityTypeUrl',type: 'url', initialWidth: 500, hideDefaultActions: true,  cellAttributes: { class: 'slds-text-link slds-text-body_regular'},typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Added To Theme On', fieldName: 'addedToThemeOnUrl', type: 'button',hideDefaultActions: true, sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'addedToThemeOnType',},variant:'base' , tooltip: {fieldName: 'addedToThemeOnType'}}},
        {label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},              
    ]

    
    //Start - Shroting values of the All the Tables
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
    //End - Shroting values of the All the Tables

    //Start - Shroting values of the All the Main Tables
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
    //End - Shroting values of the All the Tables
    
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