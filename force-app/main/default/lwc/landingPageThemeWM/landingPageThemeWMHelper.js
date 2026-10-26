import DFMAllClipsCLP from '@salesforce/resourceUrl/DFMAllClipsCLP';
import ESGAllCompany from '@salesforce/resourceUrl/ESGAllCompany';
import LPFAllPrivateEquity from '@salesforce/resourceUrl/LPFAllPrivateEquity';
import LPFAllPrivateEquityInvestments from '@salesforce/resourceUrl/LPFAllPrivateEquityInvestments';
import LPFAllHedgeFundsCLP2 from '@salesforce/resourceUrl/LPFAllHedgeFundsCLP2';
import EMAllPrimeBroker from '@salesforce/resourceUrl/EMAllPrimeBroker';
import EMAllPlacementAgent from '@salesforce/resourceUrl/EMAllPlacementAgent';
import LPFAllContactsCLP from '@salesforce/resourceUrl/LPFAllContactsCLP';
import ESGAllFundInvestment from '@salesforce/resourceUrl/ESGAllFundInvestment';
import EMAllDirectInvestment from '@salesforce/resourceUrl/EMAllDirectInvestment';
import LPFAllHedgeFundInvestments from '@salesforce/resourceUrl/LPFAllHedgeFundInvestments';
import LPFAllRealEstateInvestments from '@salesforce/resourceUrl/LPFAllRealEstateInvestments';
import EMCreditInvestments from '@salesforce/resourceUrl/EMCreditInvestments';
import EMAllExternalFund from '@salesforce/resourceUrl/EMAllExternalFund';
import EMGAllFiles from '@salesforce/resourceUrl/EMGAllFiles';
import EMAllConsultants from '@salesforce/resourceUrl/EMAllConsultants';
import FWAllClipsCLP from '@salesforce/resourceUrl/FWAllClipsCLP';
import ESGAllPrivateEquity from '@salesforce/resourceUrl/ESGAllPrivateEquity';
import ESGAllPrivateEquityInvestments from '@salesforce/resourceUrl/ESGAllPrivateEquityInvestments';
import ESGAllHedgeFunds from '@salesforce/resourceUrl/ESGAllHedgeFunds';
import ESGAllPrimeBroker from '@salesforce/resourceUrl/ESGAllPrimeBroker';
import ESGAllPlacementAgent from '@salesforce/resourceUrl/ESGAllPlacementAgent';
import ESGAllContactsCLP from '@salesforce/resourceUrl/ESGAllContactsCLP';
import ESGAllDirectInvestment from '@salesforce/resourceUrl/ESGAllDirectInvestment';
import ESGAllHedgeFundInvestments from '@salesforce/resourceUrl/ESGAllHedgeFundInvestments';
import ESGAllRealEstateInvestments from '@salesforce/resourceUrl/ESGAllRealEstateInvestments';
import ESGAllCreditInvestment from '@salesforce/resourceUrl/ESGAllCreditInvestment';
import ESGAllExternalFund from '@salesforce/resourceUrl/ESGAllExternalFund';
import ESGAllFiles from '@salesforce/resourceUrl/ESGAllFiles';
import ESGAllConsultants from '@salesforce/resourceUrl/ESGAllConsultants';
import TIFAllClipsCLP from '@salesforce/resourceUrl/TIFAllClipsCLP';
import ESGAllClipsCLP from '@salesforce/resourceUrl/ESGAllClipsCLP';

import LPFAllClipsCLP from '@salesforce/resourceUrl/LPFAllClipsCLP';
import SI2025AllClipsCLP from '@salesforce/resourceUrl/SI2025AllClipsCLP';
import SILP from '@salesforce/resourceUrl/SILP';





export const helper = {

    SuperReturnInternational2025(cmp){
        cmp.isDeafultGrid = true;
            cmp.isESGEnergy = false;
            cmp.isAdvisorTable = false;
            cmp.isIntractionCardCLP = true;

            fetch(SI2025AllClipsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    cmp.clipDataMain = JSON.parse(JSON.stringify(data));
                    cmp.clipDataMain.length >= 1 ? cmp.clipCount = cmp.clipDataMain.length : cmp.clipCount = 0;
                    cmp.clipData = cmp.clipDataMain.slice(0, 5);
                });

            fetch(ESGAllCompany) 
            .then((res) => res.json())
            .then((data) => {
                cmp.companyDataMain = JSON.parse(JSON.stringify(0));
                cmp.companyDataMain.length >= 1 ? cmp.companyCount = cmp.companyDataMain.length : cmp.companyCount = 0;
                cmp.CompanyData = cmp.companyDataMain.slice(0, 5);
            });
                
            fetch(LPFAllPrivateEquity) 
            .then((res) => res.json())
            .then((data) => {
                cmp.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
                cmp.PrivateEquityDataMain.length >= 1 ? cmp.PECount = cmp.PrivateEquityDataMain.length : cmp.PECount = 0;
                cmp.PrivateEquityData = cmp.PrivateEquityDataMain.slice(0, 5);
            });


            fetch(LPFAllPrivateEquityInvestments) 
            .then((res) => res.json())
            .then((data) => {
                cmp.PrivateEquityInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                cmp.PrivateEquityInvestmentsDataMain.length >= 1 ? cmp.PEICount = cmp.PrivateEquityInvestmentsDataMain.length : cmp.PEICount = 0;
                cmp.PrivateEquityInvestmentsData = cmp.PrivateEquityInvestmentsDataMain.slice(0, 5);
            });
            
           

            fetch(SILP) 
            .then((res) => res.json())
            .then((data) => {
                cmp.HedgeFundsDataMain = JSON.parse(JSON.stringify(data));
                cmp.HedgeFundsDataMain.length >= 1 ? cmp.HFCount = cmp.HedgeFundsDataMain.length : cmp.HFCount = 0;
                cmp.HedgeFundsData = cmp.HedgeFundsDataMain.slice(0, 5);
            });

            fetch(EMAllPrimeBroker) 
            .then((res) => res.json())
            .then((data) => {
                cmp.PrimeBrokerDataMain = JSON.parse(JSON.stringify(data));
                cmp.PrimeBrokerDataMain.length >= 1 ? cmp.PBCount = cmp.PrimeBrokerDataMain.length : cmp.PBCount = 0;
                cmp.PrimeBrokerData = cmp.PrimeBrokerDataMain.slice(0, 5);
            });

            fetch(EMAllPlacementAgent) 
            .then((res) => res.json())
            .then((data) => {
                cmp.PlacementAgentDataMain = JSON.parse(JSON.stringify(data));
                cmp.PlacementAgentDataMain.length >= 1 ? cmp.PACount = cmp.PlacementAgentDataMain.length : cmp.PACount = 0;
                cmp.PlacementAgentData = cmp.PlacementAgentDataMain.slice(0, 5);
            });

            fetch(LPFAllContactsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    cmp.contactDataMain = JSON.parse(JSON.stringify(data));
                    cmp.contactCount = cmp.contactDataMain.length;
                    cmp.data_contact = cmp.contactDataMain.slice(0, 5);
                }); 

            fetch(ESGAllFundInvestment) 
            .then((res) => res.json())
            .then((data) => {
                cmp.FundInvestmentDataMain = JSON.parse(JSON.stringify(0));
                cmp.FundInvestmentDataMain.length >= 1 ? cmp.FICount = cmp.FundInvestmentDataMain.length : cmp.FICount = 0;
                cmp.FundInvestmentData = cmp.FundInvestmentDataMain.slice(0, 5);
            });

            fetch(EMAllDirectInvestment) 
            .then((res) => res.json())
            .then((data) => {
                cmp.DirectInvestmentDataMain = JSON.parse(JSON.stringify(0));
                cmp.DirectInvestmentDataMain.length >= 1 ? cmp.DICount = cmp.DirectInvestmentDataMain.length : cmp.DICount = 0;
                cmp.DirectInvestmentData = cmp.DirectInvestmentDataMain.slice(0, 5);
            });

            fetch(LPFAllHedgeFundInvestments) 
            .then((res) => res.json())
            .then((data) => {
                cmp.HedgeFundsInvestmentsDataMain = JSON.parse(JSON.stringify(0));
                cmp.HedgeFundsInvestmentsDataMain.length >= 1 ? cmp.HFICount = cmp.HedgeFundsInvestmentsDataMain.length : cmp.HFICount = 0;
                cmp.HedgeFundsInvestmentsData = cmp.HedgeFundsInvestmentsDataMain.slice(0, 5);
            });

            fetch(LPFAllRealEstateInvestments) 
            .then((res) => res.json())
            .then((data) => {
                cmp.RealEstateInvestmentsDataMain = JSON.parse(JSON.stringify(0));
                cmp.RealEstateInvestmentsDataMain.length >= 1 ? cmp.RICount = cmp.RealEstateInvestmentsDataMain.length : cmp.RICount = 0;
                cmp.RealEstateInvestmentsData = cmp.RealEstateInvestmentsDataMain.slice(0, 5);
            });

            fetch(EMCreditInvestments) 
            .then((res) => res.json())
            .then((data) => {
                cmp.CreditInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                cmp.CreditInvestmentsDataMain.length >= 1 ? cmp.CICount = cmp.CreditInvestmentsDataMain.length : cmp.CICount = 0;
                
                cmp.CreditInvestmentsData = cmp.CreditInvestmentsDataMain.slice(0, 5);
            });

            fetch(EMAllExternalFund) 
            .then((res) => res.json())
            .then((data) => {
                cmp.ExternalFundDataMain = JSON.parse(JSON.stringify(data));
                cmp.ExternalFundDataMain.length >= 1 ? cmp.EFCount = cmp.ExternalFundDataMain.length : cmp.EFCount = 0;
                cmp.ExternalFundData = cmp.ExternalFundDataMain.slice(0, 5);
            });            

            fetch(EMGAllFiles) 
            .then((res) => res.json())
            .then((data) => {
                cmp.FilesDataMain = JSON.parse(JSON.stringify(data));
                cmp.FilesDataMain.length >= 1 ? cmp.FCount = cmp.FilesDataMain.length : cmp.FCount = 0;
                cmp.FilesData = cmp.FilesDataMain.slice(0, 5);
            });

            fetch(EMAllConsultants) 
            .then((res) => res.json())
            .then((data) => {
                cmp.ConsultantsDataMain = JSON.parse(JSON.stringify(data));
                cmp.ConsultantsDataMain.length >= 1 ? cmp.ConsultantsCount = cmp.ConsultantsDataMain.length : cmp.ConsultantsCount = 0;
                cmp.ConsultantsData = cmp.ConsultantsDataMain.slice(0, 5);
            });

            cmp.columns_Clips = [
                { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
                { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                { label: 'Created By', fieldName: 'createdBy ',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'createdBy' }, tooltip: { fieldName: 'createdBy' }, variant:'base', tooltip: { fieldName: 'createdBy' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                
            ]; 
    },

    DebtFundManagers(cmp){
            cmp.isDeafultGrid = true;
            cmp.isESGEnergy = false;
            cmp.isAdvisorTable = false;
            cmp.isIntractionCard = true;

            fetch(DFMAllClipsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    cmp.clipDataMain = JSON.parse(JSON.stringify(data));
                    cmp.clipDataMain.length >= 1 ? cmp.clipCount = cmp.clipDataMain.length : cmp.clipCount = 0;
                    cmp.clipData = cmp.clipDataMain.slice(0, 5);
                });

            fetch(ESGAllCompany) 
            .then((res) => res.json())
            .then((data) => {
                cmp.companyDataMain = JSON.parse(JSON.stringify(0));
                cmp.companyDataMain.length >= 1 ? cmp.companyCount = cmp.companyDataMain.length : cmp.companyCount = 0;
                cmp.CompanyData = cmp.companyDataMain.slice(0, 5);
            });
                
            fetch(LPFAllPrivateEquity) 
            .then((res) => res.json())
            .then((data) => {
                cmp.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
                cmp.PrivateEquityDataMain.length >= 1 ? cmp.PECount = cmp.PrivateEquityDataMain.length : cmp.PECount = 0;
                cmp.PrivateEquityData = cmp.PrivateEquityDataMain.slice(0, 5);
            });


            fetch(LPFAllPrivateEquityInvestments) 
            .then((res) => res.json())
            .then((data) => {
                cmp.PrivateEquityInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                cmp.PrivateEquityInvestmentsDataMain.length >= 1 ? cmp.PEICount = cmp.PrivateEquityInvestmentsDataMain.length : cmp.PEICount = 0;
                cmp.PrivateEquityInvestmentsData = cmp.PrivateEquityInvestmentsDataMain.slice(0, 5);
            });
            
           

            fetch(LPFAllHedgeFundsCLP2) 
            .then((res) => res.json())
            .then((data) => {
                cmp.HedgeFundsDataMain = JSON.parse(JSON.stringify(0));
                cmp.HedgeFundsDataMain.length >= 1 ? cmp.HFCount = cmp.HedgeFundsDataMain.length : cmp.HFCount = 0;
                cmp.HedgeFundsData = cmp.HedgeFundsDataMain.slice(0, 5);
            });

            fetch(EMAllPrimeBroker) 
            .then((res) => res.json())
            .then((data) => {
                cmp.PrimeBrokerDataMain = JSON.parse(JSON.stringify(0));
                cmp.PrimeBrokerDataMain.length >= 1 ? cmp.PBCount = cmp.PrimeBrokerDataMain.length : cmp.PBCount = 0;
                cmp.PrimeBrokerData = cmp.PrimeBrokerDataMain.slice(0, 5);
            });

            fetch(EMAllPlacementAgent) 
            .then((res) => res.json())
            .then((data) => {
                cmp.PlacementAgentDataMain = JSON.parse(JSON.stringify(data));
                cmp.PlacementAgentDataMain.length >= 1 ? cmp.PACount = cmp.PlacementAgentDataMain.length : cmp.PACount = 0;
                cmp.PlacementAgentData = cmp.PlacementAgentDataMain.slice(0, 5);
            });

            fetch(LPFAllContactsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    cmp.contactDataMain = JSON.parse(JSON.stringify(data));
                    cmp.contactCount = cmp.contactDataMain.length;
                    cmp.data_contact = cmp.contactDataMain.slice(0, 5);
                }); 

            fetch(ESGAllFundInvestment) 
            .then((res) => res.json())
            .then((data) => {
                cmp.FundInvestmentDataMain = JSON.parse(JSON.stringify(0));
                cmp.FundInvestmentDataMain.length >= 1 ? cmp.FICount = cmp.FundInvestmentDataMain.length : cmp.FICount = 0;
                cmp.FundInvestmentData = cmp.FundInvestmentDataMain.slice(0, 5);
            });

            fetch(EMAllDirectInvestment) 
            .then((res) => res.json())
            .then((data) => {
                cmp.DirectInvestmentDataMain = JSON.parse(JSON.stringify(0));
                cmp.DirectInvestmentDataMain.length >= 1 ? cmp.DICount = cmp.DirectInvestmentDataMain.length : cmp.DICount = 0;
                cmp.DirectInvestmentData = cmp.DirectInvestmentDataMain.slice(0, 5);
            });

            fetch(LPFAllHedgeFundInvestments) 
            .then((res) => res.json())
            .then((data) => {
                cmp.HedgeFundsInvestmentsDataMain = JSON.parse(JSON.stringify(0));
                cmp.HedgeFundsInvestmentsDataMain.length >= 1 ? cmp.HFICount = cmp.HedgeFundsInvestmentsDataMain.length : cmp.HFICount = 0;
                cmp.HedgeFundsInvestmentsData = cmp.HedgeFundsInvestmentsDataMain.slice(0, 5);
            });

            fetch(LPFAllRealEstateInvestments) 
            .then((res) => res.json())
            .then((data) => {
                cmp.RealEstateInvestmentsDataMain = JSON.parse(JSON.stringify(0));
                cmp.RealEstateInvestmentsDataMain.length >= 1 ? cmp.RICount = cmp.RealEstateInvestmentsDataMain.length : cmp.RICount = 0;
                cmp.RealEstateInvestmentsData = cmp.RealEstateInvestmentsDataMain.slice(0, 5);
            });

            fetch(EMCreditInvestments) 
            .then((res) => res.json())
            .then((data) => {
                cmp.CreditInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                cmp.CreditInvestmentsDataMain.length >= 1 ? cmp.CICount = cmp.CreditInvestmentsDataMain.length : cmp.CICount = 0;
                
                cmp.CreditInvestmentsData = cmp.CreditInvestmentsDataMain.slice(0, 5);
            });

            fetch(EMAllExternalFund) 
            .then((res) => res.json())
            .then((data) => {
                cmp.ExternalFundDataMain = JSON.parse(JSON.stringify(data));
                cmp.ExternalFundDataMain.length >= 1 ? cmp.EFCount = cmp.ExternalFundDataMain.length : cmp.EFCount = 0;
                cmp.ExternalFundData = cmp.ExternalFundDataMain.slice(0, 5);
            });            

            fetch(EMGAllFiles) 
            .then((res) => res.json())
            .then((data) => {
                cmp.FilesDataMain = JSON.parse(JSON.stringify(data));
                cmp.FilesDataMain.length >= 1 ? cmp.FCount = cmp.FilesDataMain.length : cmp.FCount = 0;
                cmp.FilesData = cmp.FilesDataMain.slice(0, 5);
            });

            fetch(EMAllConsultants) 
            .then((res) => res.json())
            .then((data) => {
                cmp.ConsultantsDataMain = JSON.parse(JSON.stringify(data));
                cmp.ConsultantsDataMain.length >= 1 ? cmp.ConsultantsCount = cmp.ConsultantsDataMain.length : cmp.ConsultantsCount = 0;
                cmp.ConsultantsData = cmp.ConsultantsDataMain.slice(0, 5);
            });

            cmp.columns_Clips = [
                { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
                { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                { label: 'Created By', fieldName: 'createdBy ',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'createdBy' }, tooltip: { fieldName: 'createdBy' }, variant:'base', tooltip: { fieldName: 'createdBy' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                
            ]; 
    },


    FundWatchlist(cmp){
        cmp.isDeafultGrid = true;
        cmp.isESGEnergy = false;
        cmp.isAdvisorTable = false;
        cmp.isIntractionCard = true;

        fetch(FWAllClipsCLP) 
            .then((res) => res.json())
            .then((data) => {
                cmp.clipDataMain = JSON.parse(JSON.stringify(data));
                cmp.clipDataMain.length >= 1 ? cmp.clipCount = cmp.clipDataMain.length : cmp.clipCount = 0;
                cmp.clipData = cmp.clipDataMain.slice(0, 5);
            });

        fetch(ESGAllCompany) 
        .then((res) => res.json())
        .then((data) => {
            cmp.companyDataMain = JSON.parse(JSON.stringify(0));
            cmp.companyDataMain.length >= 1 ? cmp.companyCount = cmp.companyDataMain.length : cmp.companyCount = 0;
            cmp.CompanyData = cmp.companyDataMain.slice(0, 5);
        });
            
        fetch(ESGAllPrivateEquity) 
        .then((res) => res.json())
        .then((data) => {
            cmp.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
            cmp.PrivateEquityDataMain.length >= 1 ? cmp.PECount = cmp.PrivateEquityDataMain.length : cmp.PECount = 0;
            cmp.PrivateEquityData = cmp.PrivateEquityDataMain.slice(0, 5);
        });


        fetch(ESGAllPrivateEquityInvestments) 
        .then((res) => res.json())
        .then((data) => {
            cmp.PrivateEquityInvestmentsDataMain = JSON.parse(JSON.stringify(data));
            cmp.PrivateEquityInvestmentsDataMain.length >= 1 ? cmp.PEICount = cmp.PrivateEquityInvestmentsDataMain.length : cmp.PEICount = 0;
            cmp.PrivateEquityInvestmentsData = cmp.PrivateEquityInvestmentsDataMain.slice(0, 5);
        });

        
        

        fetch(ESGAllHedgeFunds) 
        .then((res) => res.json())
        .then((data) => {
            cmp.HedgeFundsDataMain = JSON.parse(JSON.stringify(data));
            cmp.HedgeFundsDataMain.length >= 1 ? cmp.HFCount = cmp.HedgeFundsDataMain.length : cmp.HFCount = 0;
            cmp.HedgeFundsData = cmp.HedgeFundsDataMain.slice(0, 5);
        });

        fetch(ESGAllPrimeBroker) 
        .then((res) => res.json())
        .then((data) => {
            cmp.PrimeBrokerDataMain = JSON.parse(JSON.stringify(data));
            cmp.PrimeBrokerDataMain.length >= 1 ? cmp.PBCount = cmp.PrimeBrokerDataMain.length : cmp.PBCount = 0;
            cmp.PrimeBrokerData = cmp.PrimeBrokerDataMain.slice(0, 5);
        });

        fetch(ESGAllPlacementAgent) 
        .then((res) => res.json())
        .then((data) => {
            cmp.PlacementAgentDataMain = JSON.parse(JSON.stringify(data));
            cmp.PlacementAgentDataMain.length >= 1 ? cmp.PACount = cmp.PlacementAgentDataMain.length : cmp.PACount = 0;
            cmp.PlacementAgentData = cmp.PlacementAgentDataMain.slice(0, 5);
        });

        fetch(ESGAllContactsCLP) 
            .then((res) => res.json())
            .then((data) => {
                cmp.contactDataMain = JSON.parse(JSON.stringify(data));
                cmp.contactCount = cmp.contactDataMain.length;
                cmp.data_contact = cmp.contactDataMain.slice(0, 5);
            }); 

        fetch(ESGAllFundInvestment) 
        .then((res) => res.json())
        .then((data) => {
            cmp.FundInvestmentDataMain = JSON.parse(JSON.stringify(0));
            cmp.FundInvestmentDataMain.length >= 1 ? cmp.FICount = cmp.FundInvestmentDataMain.length : cmp.FICount = 0;
            cmp.FundInvestmentData = cmp.FundInvestmentDataMain.slice(0, 5);
        });

        fetch(ESGAllDirectInvestment) 
        .then((res) => res.json())
        .then((data) => {
            cmp.DirectInvestmentDataMain = JSON.parse(JSON.stringify(data));
            cmp.DirectInvestmentDataMain.length >= 1 ? cmp.DICount = cmp.DirectInvestmentDataMain.length : cmp.DICount = 0;
            cmp.DirectInvestmentData = cmp.DirectInvestmentDataMain.slice(0, 5);
        });

        fetch(ESGAllHedgeFundInvestments) 
        .then((res) => res.json())
        .then((data) => {
            cmp.HedgeFundsInvestmentsDataMain = JSON.parse(JSON.stringify(data));
            cmp.HedgeFundsInvestmentsDataMain.length >= 1 ? cmp.HFICount = cmp.HedgeFundsInvestmentsDataMain.length : cmp.HFICount = 0;
            cmp.HedgeFundsInvestmentsData = cmp.HedgeFundsInvestmentsDataMain.slice(0, 5);
        });

        fetch(ESGAllRealEstateInvestments) 
        .then((res) => res.json())
        .then((data) => {
            cmp.RealEstateInvestmentsDataMain = JSON.parse(JSON.stringify(data));
            cmp.RealEstateInvestmentsDataMain.length >= 1 ? cmp.RICount = cmp.RealEstateInvestmentsDataMain.length : cmp.RICount = 0;
            cmp.RealEstateInvestmentsData = cmp.RealEstateInvestmentsDataMain.slice(0, 5);
        });

        fetch(ESGAllCreditInvestment) 
        .then((res) => res.json())
        .then((data) => {
            cmp.CreditInvestmentsDataMain = JSON.parse(JSON.stringify(data));
            cmp.CreditInvestmentsDataMain.length >= 1 ? cmp.CICount = cmp.CreditInvestmentsDataMain.length : cmp.CICount = 0;
            
            cmp.CreditInvestmentsData = cmp.CreditInvestmentsDataMain.slice(0, 5);
        });

        fetch(ESGAllExternalFund) 
        .then((res) => res.json())
        .then((data) => {
            cmp.ExternalFundDataMain = JSON.parse(JSON.stringify(data));
            cmp.ExternalFundDataMain.length >= 1 ? cmp.EFCount = cmp.ExternalFundDataMain.length : cmp.EFCount = 0;
            cmp.ExternalFundData = cmp.ExternalFundDataMain.slice(0, 5);
        });            

        fetch(ESGAllFiles) 
        .then((res) => res.json())
        .then((data) => {
            cmp.FilesDataMain = JSON.parse(JSON.stringify(data));
            cmp.FilesDataMain.length >= 1 ? cmp.FCount = cmp.FilesDataMain.length : cmp.FCount = 0;
            cmp.FilesData = cmp.FilesDataMain.slice(0, 5);
        });

        fetch(ESGAllConsultants) 
        .then((res) => res.json())
        .then((data) => {
            cmp.ConsultantsDataMain = JSON.parse(JSON.stringify(data));
            cmp.ConsultantsDataMain.length >= 1 ? cmp.ConsultantsCount = cmp.ConsultantsDataMain.length : cmp.ConsultantsCount = 0;
            cmp.ConsultantsData = cmp.ConsultantsDataMain.slice(0, 5);
        });
    },

    TopCoInvestmentFunds(cmp){
        cmp.isDeafultGrid = true;
        cmp.isESGEnergy = false;
        cmp.isAdvisorTable = false;
        cmp.isIntractionCard = true;

            fetch(TIFAllClipsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    cmp.clipDataMain = JSON.parse(JSON.stringify(data));
                    cmp.clipDataMain.length >= 1 ? cmp.clipCount = cmp.clipDataMain.length : cmp.clipCount = 0;
                    cmp.clipData = cmp.clipDataMain.slice(0, 5);
                });

            fetch(ESGAllCompany) 
            .then((res) => res.json())
            .then((data) => {
                cmp.companyDataMain = JSON.parse(JSON.stringify(0));
                cmp.companyDataMain.length >= 1 ? cmp.companyCount = cmp.companyDataMain.length : cmp.companyCount = 0;
                cmp.CompanyData = cmp.companyDataMain.slice(0, 5);
            });
                
            fetch(ESGAllPrivateEquity) 
            .then((res) => res.json())
            .then((data) => {
                cmp.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
                cmp.PrivateEquityDataMain.length >= 1 ? cmp.PECount = cmp.PrivateEquityDataMain.length : cmp.PECount = 0;
                cmp.PrivateEquityData = cmp.PrivateEquityDataMain.slice(0, 5);
            });


            fetch(ESGAllPrivateEquityInvestments) 
            .then((res) => res.json())
            .then((data) => {
                cmp.PrivateEquityInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                cmp.PrivateEquityInvestmentsDataMain.length >= 1 ? cmp.PEICount = cmp.PrivateEquityInvestmentsDataMain.length : cmp.PEICount = 0;
                cmp.PrivateEquityInvestmentsData = cmp.PrivateEquityInvestmentsDataMain.slice(0, 5);
            });

            
           

            fetch(ESGAllHedgeFunds) 
            .then((res) => res.json())
            .then((data) => {
                cmp.HedgeFundsDataMain = JSON.parse(JSON.stringify(data));
                cmp.HedgeFundsDataMain.length >= 1 ? cmp.HFCount = cmp.HedgeFundsDataMain.length : cmp.HFCount = 0;
                cmp.HedgeFundsData = cmp.HedgeFundsDataMain.slice(0, 5);
            });

            fetch(ESGAllPrimeBroker) 
            .then((res) => res.json())
            .then((data) => {
                cmp.PrimeBrokerDataMain = JSON.parse(JSON.stringify(data));
                cmp.PrimeBrokerDataMain.length >= 1 ? cmp.PBCount = cmp.PrimeBrokerDataMain.length : cmp.PBCount = 0;
                cmp.PrimeBrokerData = cmp.PrimeBrokerDataMain.slice(0, 5);
            });

            fetch(ESGAllPlacementAgent) 
            .then((res) => res.json())
            .then((data) => {
                cmp.PlacementAgentDataMain = JSON.parse(JSON.stringify(data));
                cmp.PlacementAgentDataMain.length >= 1 ? cmp.PACount = cmp.PlacementAgentDataMain.length : cmp.PACount = 0;
                cmp.PlacementAgentData = cmp.PlacementAgentDataMain.slice(0, 5);
            });

            fetch(ESGAllContactsCLP) 
                .then((res) => res.json())
                .then((data) => {
                    cmp.contactDataMain = JSON.parse(JSON.stringify(data));
                    cmp.contactCount = cmp.contactDataMain.length;
                    cmp.data_contact = cmp.contactDataMain.slice(0, 5);
                }); 

            fetch(ESGAllFundInvestment) 
            .then((res) => res.json())
            .then((data) => {
                cmp.FundInvestmentDataMain = JSON.parse(JSON.stringify(0));
                cmp.FundInvestmentDataMain.length >= 1 ? cmp.FICount = cmp.FundInvestmentDataMain.length : cmp.FICount = 0;
                cmp.FundInvestmentData = cmp.FundInvestmentDataMain.slice(0, 5);
            });

            fetch(ESGAllDirectInvestment) 
            .then((res) => res.json())
            .then((data) => {
                cmp.DirectInvestmentDataMain = JSON.parse(JSON.stringify(data));
                cmp.DirectInvestmentDataMain.length >= 1 ? cmp.DICount = cmp.DirectInvestmentDataMain.length : cmp.DICount = 0;
                cmp.DirectInvestmentData = cmp.DirectInvestmentDataMain.slice(0, 5);
            });

            fetch(ESGAllHedgeFundInvestments) 
            .then((res) => res.json())
            .then((data) => {
                cmp.HedgeFundsInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                cmp.HedgeFundsInvestmentsDataMain.length >= 1 ? cmp.HFICount = cmp.HedgeFundsInvestmentsDataMain.length : cmp.HFICount = 0;
                cmp.HedgeFundsInvestmentsData = cmp.HedgeFundsInvestmentsDataMain.slice(0, 5);
            });

            fetch(ESGAllRealEstateInvestments) 
            .then((res) => res.json())
            .then((data) => {
                cmp.RealEstateInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                cmp.RealEstateInvestmentsDataMain.length >= 1 ? cmp.RICount = cmp.RealEstateInvestmentsDataMain.length : cmp.RICount = 0;
                cmp.RealEstateInvestmentsData = cmp.RealEstateInvestmentsDataMain.slice(0, 5);
            });

            fetch(ESGAllCreditInvestment) 
            .then((res) => res.json())
            .then((data) => {
                cmp.CreditInvestmentsDataMain = JSON.parse(JSON.stringify(data));
                cmp.CreditInvestmentsDataMain.length >= 1 ? cmp.CICount = cmp.CreditInvestmentsDataMain.length : cmp.CICount = 0;
                
                cmp.CreditInvestmentsData = cmp.CreditInvestmentsDataMain.slice(0, 5);
            });

            fetch(ESGAllExternalFund) 
            .then((res) => res.json())
            .then((data) => {
                cmp.ExternalFundDataMain = JSON.parse(JSON.stringify(data));
                cmp.ExternalFundDataMain.length >= 1 ? cmp.EFCount = cmp.ExternalFundDataMain.length : thicmps.EFCount = 0;
                cmp.ExternalFundData = cmp.ExternalFundDataMain.slice(0, 5);
            });            

            fetch(ESGAllFiles) 
            .then((res) => res.json())
            .then((data) => {
                cmp.FilesDataMain = JSON.parse(JSON.stringify(data));
                cmp.FilesDataMain.length >= 1 ? cmp.FCount = cmp.FilesDataMain.length : cmp.FCount = 0;
                cmp.FilesData = cmp.FilesDataMain.slice(0, 5);
            });

            fetch(ESGAllConsultants) 
            .then((res) => res.json())
            .then((data) => {
                cmp.ConsultantsDataMain = JSON.parse(JSON.stringify(data));
                cmp.ConsultantsDataMain.length >= 1 ? cmp.ConsultantsCount = cmp.ConsultantsDataMain.length : cmp.ConsultantsCount = 0;
                cmp.ConsultantsData = cmp.ConsultantsDataMain.slice(0, 5);
            });
    },

    LondonFundManagers(cmp){
        cmp.isDeafultGrid = true;
        cmp.isESGEnergy = false;
        cmp.isAdvisorTable = false;
        cmp.isIntractionCard = true;

        fetch(ESGAllClipsCLP) 
            .then((res) => res.json())
            .then((data) => {
                cmp.clipDataMain = JSON.parse(JSON.stringify(data));
                cmp.clipDataMain.length >= 1 ? cmp.clipCount = cmp.clipDataMain.length : cmp.clipCount = 0;
                cmp.clipData = cmp.clipDataMain.slice(0, 5);
            });

        fetch(ESGAllCompany) 
        .then((res) => res.json())
        .then((data) => {
            cmp.companyDataMain = JSON.parse(JSON.stringify(0));
            cmp.companyDataMain.length >= 1 ? cmp.companyCount = cmp.companyDataMain.length : cmp.companyCount = 0;
            cmp.CompanyData = cmp.companyDataMain.slice(0, 5);
        });
            
        fetch(ESGAllPrivateEquity) 
        .then((res) => res.json())
        .then((data) => {
            cmp.PrivateEquityDataMain = JSON.parse(JSON.stringify(data));
            cmp.PrivateEquityDataMain.length >= 1 ? cmp.PECount = cmp.PrivateEquityDataMain.length : cmp.PECount = 0;
            cmp.PrivateEquityData = cmp.PrivateEquityDataMain.slice(0, 5);
        });


        fetch(ESGAllPrivateEquityInvestments) 
        .then((res) => res.json())
        .then((data) => {
            cmp.PrivateEquityInvestmentsDataMain = JSON.parse(JSON.stringify(data));
            cmp.PrivateEquityInvestmentsDataMain.length >= 1 ? cmp.PEICount = cmp.PrivateEquityInvestmentsDataMain.length : cmp.PEICount = 0;
            cmp.PrivateEquityInvestmentsData = cmp.PrivateEquityInvestmentsDataMain.slice(0, 5);
        });

        
        

        fetch(ESGAllHedgeFunds) 
        .then((res) => res.json())
        .then((data) => {
            cmp.HedgeFundsDataMain = JSON.parse(JSON.stringify(data));
            cmp.HedgeFundsDataMain.length >= 1 ? cmp.HFCount = cmp.HedgeFundsDataMain.length : cmp.HFCount = 0;
            cmp.HedgeFundsData = cmp.HedgeFundsDataMain.slice(0, 5);
        });

        fetch(ESGAllPrimeBroker) 
        .then((res) => res.json())
        .then((data) => {
            cmp.PrimeBrokerDataMain = JSON.parse(JSON.stringify(data));
            cmp.PrimeBrokerDataMain.length >= 1 ? cmp.PBCount = cmp.PrimeBrokerDataMain.length : cmp.PBCount = 0;
            cmp.PrimeBrokerData = cmp.PrimeBrokerDataMain.slice(0, 5);
        });

        fetch(ESGAllPlacementAgent) 
        .then((res) => res.json())
        .then((data) => {
            cmp.PlacementAgentDataMain = JSON.parse(JSON.stringify(data));
            cmp.PlacementAgentDataMain.length >= 1 ? cmp.PACount = cmp.PlacementAgentDataMain.length : cmp.PACount = 0;
            cmp.PlacementAgentData = cmp.PlacementAgentDataMain.slice(0, 5);
        });

        fetch(ESGAllContactsCLP) 
            .then((res) => res.json())
            .then((data) => {
                cmp.contactDataMain = JSON.parse(JSON.stringify(data));
                cmp.contactCount = cmp.contactDataMain.length;
                cmp.data_contact = cmp.contactDataMain.slice(0, 5);
            }); 

        fetch(ESGAllFundInvestment) 
        .then((res) => res.json())
        .then((data) => {
            cmp.FundInvestmentDataMain = JSON.parse(JSON.stringify(0));
            cmp.FundInvestmentDataMain.length >= 1 ? cmp.FICount = cmp.FundInvestmentDataMain.length : cmp.FICount = 0;
            cmp.FundInvestmentData = cmp.FundInvestmentDataMain.slice(0, 5);
        });

        fetch(ESGAllDirectInvestment) 
        .then((res) => res.json())
        .then((data) => {
            cmp.DirectInvestmentDataMain = JSON.parse(JSON.stringify(data));
            cmp.DirectInvestmentDataMain.length >= 1 ? cmp.DICount = cmp.DirectInvestmentDataMain.length : cmp.DICount = 0;
            cmp.DirectInvestmentData = cmp.DirectInvestmentDataMain.slice(0, 5);
        });

        fetch(ESGAllHedgeFundInvestments) 
        .then((res) => res.json())
        .then((data) => {
            cmp.HedgeFundsInvestmentsDataMain = JSON.parse(JSON.stringify(data));
            cmp.HedgeFundsInvestmentsDataMain.length >= 1 ? cmp.HFICount = cmp.HedgeFundsInvestmentsDataMain.length : cmp.HFICount = 0;
            cmp.HedgeFundsInvestmentsData = cmp.HedgeFundsInvestmentsDataMain.slice(0, 5);
        });

        fetch(ESGAllRealEstateInvestments) 
        .then((res) => res.json())
        .then((data) => {
            cmp.RealEstateInvestmentsDataMain = JSON.parse(JSON.stringify(data));
            cmp.RealEstateInvestmentsDataMain.length >= 1 ? cmp.RICount = cmp.RealEstateInvestmentsDataMain.length : cmp.RICount = 0;
            cmp.RealEstateInvestmentsData = cmp.RealEstateInvestmentsDataMain.slice(0, 5);
        });

        fetch(ESGAllCreditInvestment) 
        .then((res) => res.json())
        .then((data) => {
            cmp.CreditInvestmentsDataMain = JSON.parse(JSON.stringify(data));
            cmp.CreditInvestmentsDataMain.length >= 1 ? cmp.CICount = cmp.CreditInvestmentsDataMain.length : cmp.CICount = 0;
            
            cmp.CreditInvestmentsData = cmp.CreditInvestmentsDataMain.slice(0, 5);
        });

        fetch(ESGAllExternalFund) 
        .then((res) => res.json())
        .then((data) => {
            cmp.ExternalFundDataMain = JSON.parse(JSON.stringify(data));
            cmp.ExternalFundDataMain.length >= 1 ? cmp.EFCount = cmp.ExternalFundDataMain.length : cmp.EFCount = 0;
            cmp.ExternalFundData = cmp.ExternalFundDataMain.slice(0, 5);
        });            

        fetch(ESGAllFiles) 
        .then((res) => res.json())
        .then((data) => {
            cmp.FilesDataMain = JSON.parse(JSON.stringify(data));
            cmp.FilesDataMain.length >= 1 ? cmp.FCount = cmp.FilesDataMain.length : cmp.FCount = 0;
            cmp.FilesData = cmp.FilesDataMain.slice(0, 5);
        });

        fetch(ESGAllConsultants) 
        .then((res) => res.json())
        .then((data) => {
            cmp.ConsultantsDataMain = JSON.parse(JSON.stringify(data));
            cmp.ConsultantsDataMain.length >= 1 ? cmp.ConsultantsCount = cmp.ConsultantsDataMain.length : cmp.ConsultantsCount = 0;
            cmp.ConsultantsData = cmp.ConsultantsDataMain.slice(0, 5);
        });
    }

}