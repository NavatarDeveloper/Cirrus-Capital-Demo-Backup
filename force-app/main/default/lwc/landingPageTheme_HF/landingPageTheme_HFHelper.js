//import ESGAllIntermediary from '@salesforce/resourceUrl/ESGAllIntermediary';
import ESGAllDeals from '@salesforce/resourceUrl/ESGAllDeals';
import ESGAllCompany from '@salesforce/resourceUrl/ESGAllCompany';
import ESGAllFinancialSponsors from '@salesforce/resourceUrl/ESGAllFinancialSponsors';
import ESGServiceProvider from '@salesforce/resourceUrl/ESGServiceProvider';
import ESGAllClips from '@salesforce/resourceUrl/ESGAllClips';
import ESGAllContacts from '@salesforce/resourceUrl/ESGAllContacts';
import ESGTheme from '@salesforce/resourceUrl/ESGTheme';
import REGP4Company from '@salesforce/resourceUrl/REGP4Company';
import REP4Contacts from '@salesforce/resourceUrl/REP4Contacts';
import REP4Security from '@salesforce/resourceUrl/REP4Security';
import REP4Ideas from '@salesforce/resourceUrl/REP4Ideas';
import REP4Clips from '@salesforce/resourceUrl/REP4Clips';
import REP3Security from '@salesforce/resourceUrl/REP3Security';
import InvestorJSONData from '@salesforce/resourceUrl/InvestorJSONData';
import ConsultantsJSONData from '@salesforce/resourceUrl/ConsultantsJSONData';
import ZeroDataJSON from '@salesforce/resourceUrl/ZeroDataJSON';





export const helper = {

   

    ESGEnergyHelper(cmp){
            cmp.isCompaniesGPO = true;
            cmp.isCompaniesCX = false;
            cmp.isintermediaryGpo = true;
            cmp.isintermediaryCX = false;
            cmp.isDeafultGrid = true;
            cmp.isCustomeExpManagement = false;
            cmp.isAdvisorTable = true;
            cmp.isIntractionTiles = false;
            cmp.isESGEnergy = false;

            

            if(cmp.nvtrKaPage){
                //let myScrollDiv = cmp.template.querySelector(".clsScrollClass");
                //alert(myScrollDiv);
            }

            fetch(ESGAllIntermediary) 
                .then((res) => res.json())
                .then((data) => {
                    cmp.data_Intermediatorymain = JSON.parse(JSON.stringify(data));
                    cmp.intermediayCount = cmp.data_Intermediatorymain.length;
                    cmp.data_Intermediatory = cmp.data_Intermediatorymain.slice(0, 5);
                });            
                
            fetch(ESGAllDeals) 
                .then((res) => res.json())
                .then((data) => {
                    cmp.dealDataMain = JSON.parse(JSON.stringify(data));
                    cmp.dealCount = cmp.dealDataMain.length;
                    cmp.data_deal = cmp.dealDataMain.slice(0, 5);
                }); 

            fetch(ESGAllCompany) 
                .then((res) => res.json())
                .then((data) => {
                    cmp.companyDataMain = JSON.parse(JSON.stringify(data));
                    cmp.companyCount = cmp.companyDataMain.length;
                    cmp.companyData = cmp.companyDataMain.slice(0, 5);
                }); 
                
            fetch(ESGAllFinancialSponsors) 
                .then((res) => res.json())
                .then((data) => {
                    cmp.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                    cmp.FinancialSponsorCount = cmp.FinancialSponsorsDataMain.length;
                    cmp.FinancialSponsorsData = cmp.FinancialSponsorsDataMain.slice(0, 5);
                });   
                
            fetch(ESGServiceProvider) 
                .then((res) => res.json())
                .then((data) => {
                    cmp.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
                    cmp.serviceProviderCount = cmp.serviceProviderDataMain.length;
                    cmp.serviceProviderData = cmp.serviceProviderDataMain.slice(0, 5);
                });       

            fetch(ESGAllClips) 
                .then((res) => res.json())
                .then((data) => {
                    cmp.clipDataMain = JSON.parse(JSON.stringify(data));
                    cmp.clipCount = cmp.clipDataMain.length;
                    cmp.clipData = cmp.clipDataMain.slice(0, 5);
                }); 

            fetch(ESGAllContacts) 
                .then((res) => res.json())
                .then((data) => {
                    cmp.contactDataMain = JSON.parse(JSON.stringify(data));
                    cmp.contactCount = cmp.contactDataMain.length;
                    cmp.data_contact = cmp.contactDataMain.slice(0, 5);
                }); 

            fetch(ESGTheme) 
                .then((res) => res.json())
                .then((data) => {
                    cmp.themeDataMain = JSON.parse(JSON.stringify(data));
                    cmp.themeCount = cmp.themeDataMain.length;
                    cmp.themeData = cmp.themeDataMain.slice(0, 5);
                }); 

            
        
            cmp.columns_Clips = [
                { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
                //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
                { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
                 
                { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
                //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
            ];
    },

    TopSalesRelationships(cmp){
        cmp.isCompaniesGPO = true;
        cmp.isCompaniesCX = false;
        cmp.isintermediaryGpo = true;
        cmp.isintermediaryCX = false;
        cmp.isDeafultGrid = true;
        cmp.isCustomeExpManagement = false;
        cmp.isAdvisorTable = false;
        cmp.isIntractionTiles = false;
        cmp.isIntractionCard = true
        cmp.isESGEnergy = false;

        

        if(cmp.nvtrKaPage){
            //let myScrollDiv = cmp.template.querySelector(".clsScrollClass");
            //alert(myScrollDiv);
        }

      

        fetch(REP4Security) 
            .then((res) => res.json())
            .then((data) => {
                cmp.securityMainData = JSON.parse(JSON.stringify(0)); 
                cmp.securityMainData.length > 1 ? cmp.securityCount = cmp.securityMainData.length : cmp.securityCount = 0;
                cmp.securityData = cmp.securityMainData.slice(0, 5);
            });     
            
        fetch(REP4Ideas) 
        .then((res) => res.json())
        .then((data) => {
            cmp.ideaDataMain = JSON.parse(JSON.stringify(0));
            cmp.ideaDataMain.length > 1 ? cmp.ideaCount = cmp.ideaDataMain.length : cmp.ideaCount = 0;
            cmp.ideaData = cmp.ideaDataMain.slice(0, 5);
        }); 
            
        // fetch(ESGAllDeals) 
        //     .then((res) => res.json())
        //     .then((data) => {
        //         cmp.dealDataMain = JSON.parse(JSON.stringify(data));
        //         cmp.dealCount = cmp.dealDataMain.length;
        //         cmp.data_deal = cmp.dealDataMain.slice(0, 5);
        //     }); 

        fetch(REGP4Company) 
            .then((res) => res.json())
            .then((data) => {
                cmp.companyDataMain = JSON.parse(JSON.stringify(data));
                cmp.companyCount = cmp.companyDataMain.length;
                cmp.companyData = cmp.companyDataMain.slice(0, 5);
            }); 
            
        // fetch(ESGAllFinancialSponsors) 
        //     .then((res) => res.json())
        //     .then((data) => {
        //         cmp.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(data));
        //         cmp.FinancialSponsorCount = cmp.FinancialSponsorsDataMain.length;
        //         cmp.FinancialSponsorsData = cmp.FinancialSponsorsDataMain.slice(0, 5);
        //     });   
            
        // fetch(ESGServiceProvider) 
        //     .then((res) => res.json())
        //     .then((data) => {
        //         cmp.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
        //         cmp.serviceProviderCount = cmp.serviceProviderDataMain.length;
        //         cmp.serviceProviderData = cmp.serviceProviderDataMain.slice(0, 5);
        //     });       

        fetch(REP4Clips) 
            .then((res) => res.json())
            .then((data) => {
                cmp.clipDataMain = JSON.parse(JSON.stringify(0));
                cmp.clipDataMain.length > 1 ? cmp.clipCount = cmp.clipDataMain.length : cmp.clipCount = 0;
                cmp.clipData = cmp.clipDataMain.slice(0, 5);
            }); 

        fetch(REP4Contacts) 
            .then((res) => res.json())
            .then((data) => {
                cmp.contactDataMain = JSON.parse(JSON.stringify(data));
                cmp.contactCount = cmp.contactDataMain.length;
                cmp.data_contact = cmp.contactDataMain.slice(0, 5);
            }); 

        // fetch(ESGTheme) 
        //     .then((res) => res.json())
        //     .then((data) => {
        //         cmp.themeDataMain = JSON.parse(JSON.stringify(data));
        //         cmp.themeCount = cmp.themeDataMain.length;
        //         cmp.themeData = cmp.themeDataMain.slice(0, 5);
        //     }); 

        
    
        cmp.columns_Clips = [
            { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
            //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
            { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
             
            { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
            //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
        ];
    },

    RenewablesEnergyPage4(cmp){
        cmp.isCompaniesGPO = true;
        cmp.isCompaniesCX = false;
        cmp.isintermediaryGpo = true;
        cmp.isintermediaryCX = false;
        cmp.isDeafultGrid = true;
        cmp.isCustomeExpManagement = false;
        cmp.isAdvisorTable = false;
        cmp.isIntractionTiles = false;
        cmp.isIntractionCard = true
        cmp.isESGEnergy = false;

        

        if(cmp.nvtrKaPage){
            //let myScrollDiv = cmp.template.querySelector(".clsScrollClass");
            //alert(myScrollDiv);
        }

        fetch(InvestorJSONData) 
        .then((res) => res.json())
        .then((data) => {
            cmp.investorDataMain = JSON.parse(JSON.stringify(data));
            cmp.InvestorsCount = cmp.investorDataMain.length;
            cmp.InvestorsData = cmp.investorDataMain.slice(0, 5);
        });
    
        fetch(ConsultantsJSONData) 
        .then((res) => res.json())
        .then((data) => {
            cmp.consultantsDataMain = JSON.parse(JSON.stringify(data));
            cmp.consultantsCount = cmp.consultantsDataMain.length;
            cmp.ConsultantsData = cmp.consultantsDataMain.slice(0, 5);
        });

        //fetch(REP4Security) commneted code by raju on dated 03-09-2024 
        fetch(REP3Security) 
            .then((res) => res.json())
            .then((data) => {
                cmp.securityMainData = JSON.parse(JSON.stringify(data));
                cmp.securityCount = cmp.securityMainData.length;
                cmp.securityData = cmp.securityMainData.slice(0, 5);
            });     
            
        fetch(REP4Ideas) 
        .then((res) => res.json())
        .then((data) => {
            cmp.ideaDataMain = JSON.parse(JSON.stringify(data));
            cmp.ideaCount = cmp.ideaDataMain.length;
            cmp.ideaData = cmp.ideaDataMain.slice(0, 5);
        }); 
            
        fetch(ESGAllDeals) 
            .then((res) => res.json())
            .then((data) => {
                cmp.dealDataMain = JSON.parse(JSON.stringify(data));
                cmp.dealCount = cmp.dealDataMain.length;
                cmp.data_deal = cmp.dealDataMain.slice(0, 5);
            }); 

        fetch(REGP4Company) 
            .then((res) => res.json())
            .then((data) => {
                cmp.companyDataMain = JSON.parse(JSON.stringify(data));
                cmp.companyCount = cmp.companyDataMain.length;
                cmp.companyData = cmp.companyDataMain.slice(0, 5);
            }); 
            
        fetch(ESGAllFinancialSponsors) 
            .then((res) => res.json())
            .then((data) => {
                cmp.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(data));
                cmp.FinancialSponsorCount = cmp.FinancialSponsorsDataMain.length;
                cmp.FinancialSponsorsData = cmp.FinancialSponsorsDataMain.slice(0, 5);
            });   
            
        fetch(ESGServiceProvider) 
            .then((res) => res.json())
            .then((data) => {
                cmp.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
                cmp.serviceProviderCount = cmp.serviceProviderDataMain.length;
                cmp.serviceProviderData = cmp.serviceProviderDataMain.slice(0, 5);
            });       

        fetch(REP4Clips) 
            .then((res) => res.json())
            .then((data) => {
                cmp.clipDataMain = JSON.parse(JSON.stringify(data));
                cmp.clipCount = cmp.clipDataMain.length;
                cmp.clipData = cmp.clipDataMain.slice(0, 5);
            }); 

        fetch(REP4Contacts) 
            .then((res) => res.json())
            .then((data) => {
                cmp.contactDataMain = JSON.parse(JSON.stringify(data));
                cmp.contactCount = cmp.contactDataMain.length;
                cmp.data_contact = cmp.contactDataMain.slice(0, 5);
            }); 

        fetch(ESGTheme) 
            .then((res) => res.json())
            .then((data) => {
                cmp.themeDataMain = JSON.parse(JSON.stringify(data));
                cmp.themeCount = cmp.themeDataMain.length;
                cmp.themeData = cmp.themeDataMain.slice(0, 5);
            }); 

        
    
        cmp.columns_Clips = [
            { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
            //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
            { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
             
            { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
            //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
        ];
},

RenewablesEnergyPage3(cmp){
    cmp.isCompaniesGPO = true;
    cmp.isCompaniesCX = false;
    cmp.isintermediaryGpo = true;
    cmp.isintermediaryCX = false;
    cmp.isDeafultGrid = true;
    cmp.isCustomeExpManagement = false;
    cmp.isAdvisorTable = false;
    cmp.isIntractionTiles = false;
    cmp.isIntractionCard = true
    cmp.RenewablesEnergyPage3 = true;

    

    if(cmp.nvtrKaPage){
        //let myScrollDiv = cmp.template.querySelector(".clsScrollClass");
        //alert(myScrollDiv);
    }

    fetch(InvestorJSONData) 
    .then((res) => res.json())
    .then((data) => {
        cmp.investorDataMain = JSON.parse(JSON.stringify(data));
        cmp.InvestorsCount = cmp.investorDataMain.length;
        cmp.InvestorsData = cmp.investorDataMain.slice(0, 5);
    });

    fetch(ConsultantsJSONData) 
    .then((res) => res.json())
    .then((data) => {
        cmp.consultantsDataMain = JSON.parse(JSON.stringify(data));
        cmp.consultantsCount = cmp.consultantsDataMain.length;
        cmp.ConsultantsData = cmp.consultantsDataMain.slice(0, 5);
    });  

    fetch(REP3Security) 
        .then((res) => res.json())
        .then((data) => {
            cmp.securityMainData = JSON.parse(JSON.stringify(data));
            cmp.securityCount = cmp.securityMainData.length;
            cmp.securityData = cmp.securityMainData.slice(0, 5);
        });     
        
    fetch(REP4Ideas) 
    .then((res) => res.json())
    .then((data) => {
        cmp.ideaDataMain = JSON.parse(JSON.stringify(data));
        cmp.ideaCount = cmp.ideaDataMain.length;
        cmp.ideaData = cmp.ideaDataMain.slice(0, 5);
    }); 
        
    fetch(ESGAllDeals) 
        .then((res) => res.json())
        .then((data) => {
            cmp.dealDataMain = JSON.parse(JSON.stringify(data));
            cmp.dealCount = cmp.dealDataMain.length;
            cmp.data_deal = cmp.dealDataMain.slice(0, 5);
        }); 

    fetch(REGP4Company) 
        .then((res) => res.json())
        .then((data) => {
            cmp.companyDataMain = JSON.parse(JSON.stringify(data));
            cmp.companyCount = cmp.companyDataMain.length;
            cmp.companyData = cmp.companyDataMain.slice(0, 5);
        }); 
        
    fetch(ESGAllFinancialSponsors) 
        .then((res) => res.json())
        .then((data) => {
            cmp.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(data));
            cmp.FinancialSponsorCount = cmp.FinancialSponsorsDataMain.length;
            cmp.FinancialSponsorsData = cmp.FinancialSponsorsDataMain.slice(0, 5);
        });   
        
    fetch(ESGServiceProvider) 
        .then((res) => res.json())
        .then((data) => {
            cmp.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
            cmp.serviceProviderCount = cmp.serviceProviderDataMain.length;
            cmp.serviceProviderData = cmp.serviceProviderDataMain.slice(0, 5);
        });       

    fetch(REP4Clips) 
        .then((res) => res.json())
        .then((data) => {
            cmp.clipDataMain = JSON.parse(JSON.stringify(data));
            cmp.clipCount = cmp.clipDataMain.length;
            cmp.clipData = cmp.clipDataMain.slice(0, 5);
        }); 

    fetch(REP4Contacts) 
        .then((res) => res.json())
        .then((data) => {
            cmp.contactDataMain = JSON.parse(JSON.stringify(data));
            cmp.contactCount = cmp.contactDataMain.length;
            cmp.data_contact = cmp.contactDataMain.slice(0, 5);
        }); 

    fetch(ESGTheme) 
        .then((res) => res.json())
        .then((data) => {
            cmp.themeDataMain = JSON.parse(JSON.stringify(data));
            cmp.themeCount = cmp.themeDataMain.length;
            cmp.themeData = cmp.themeDataMain.slice(0, 5);
        }); 

    

    cmp.columns_Clips = [
        { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
        //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
        { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
         
        { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
        //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
    ];
},

RenewablesEnergyPage2(cmp){
    cmp.isCompaniesGPO = true;
    cmp.isCompaniesCX = false;
    cmp.isintermediaryGpo = true;
    cmp.isintermediaryCX = false;
    cmp.isDeafultGrid = true;
    cmp.isCustomeExpManagement = false;
    cmp.isAdvisorTable = false;
    cmp.isIntractionTiles = false;
    cmp.isIntractionCard = true
    cmp.RenewablesEnergyPage3 = false;

    

    if(cmp.nvtrKaPage){
        //let myScrollDiv = cmp.template.querySelector(".clsScrollClass");
        //alert(myScrollDiv);
    }

    fetch(InvestorJSONData) 
    .then((res) => res.json())
    .then((data) => {
        cmp.investorDataMain = JSON.parse(JSON.stringify(data));
        cmp.InvestorsCount = cmp.investorDataMain.length;
        cmp.InvestorsData = cmp.investorDataMain.slice(0, 5);
    });

    fetch(ConsultantsJSONData) 
    .then((res) => res.json())
    .then((data) => {
        cmp.consultantsDataMain = JSON.parse(JSON.stringify(data));
        cmp.consultantsCount = cmp.consultantsDataMain.length;
        cmp.ConsultantsData = cmp.consultantsDataMain.slice(0, 5);
    });
  

    fetch(REP3Security) 
        .then((res) => res.json())
        .then((data) => {
            cmp.securityMainData = JSON.parse(JSON.stringify(data));
            cmp.securityCount = cmp.securityMainData.length;
            cmp.securityData = cmp.securityMainData.slice(0, 5);
        });     
        
    fetch(REP4Ideas) 
    .then((res) => res.json())
    .then((data) => {
        cmp.ideaDataMain = JSON.parse(JSON.stringify(data));
        cmp.ideaCount = cmp.ideaDataMain.length;
        cmp.ideaData = cmp.ideaDataMain.slice(0, 5);
    }); 
        
    fetch(ESGAllDeals) 
        .then((res) => res.json())
        .then((data) => {
            cmp.dealDataMain = JSON.parse(JSON.stringify(data));
            cmp.dealCount = cmp.dealDataMain.length;
            cmp.data_deal = cmp.dealDataMain.slice(0, 5);
        }); 

    fetch(REGP4Company) 
        .then((res) => res.json())
        .then((data) => {
            cmp.companyDataMain = JSON.parse(JSON.stringify(data));
            cmp.companyCount = cmp.companyDataMain.length;
            cmp.companyData = cmp.companyDataMain.slice(0, 5);
        }); 
        
    fetch(ESGAllFinancialSponsors) 
        .then((res) => res.json())
        .then((data) => {
            cmp.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(data));
            cmp.FinancialSponsorCount = cmp.FinancialSponsorsDataMain.length;
            cmp.FinancialSponsorsData = cmp.FinancialSponsorsDataMain.slice(0, 5);
        });   
        
    fetch(ESGServiceProvider) 
        .then((res) => res.json())
        .then((data) => {
            cmp.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
            cmp.serviceProviderCount = cmp.serviceProviderDataMain.length;
            cmp.serviceProviderData = cmp.serviceProviderDataMain.slice(0, 5);
        });       

    fetch(REP4Clips) 
        .then((res) => res.json())
        .then((data) => {
            cmp.clipDataMain = JSON.parse(JSON.stringify(data));
            cmp.clipCount = cmp.clipDataMain.length;
            cmp.clipData = cmp.clipDataMain.slice(0, 5);
        }); 

    fetch(REP4Contacts) 
        .then((res) => res.json())
        .then((data) => {
            cmp.contactDataMain = JSON.parse(JSON.stringify(data));
            cmp.contactCount = cmp.contactDataMain.length;
            cmp.data_contact = cmp.contactDataMain.slice(0, 5);
        }); 

    fetch(ESGTheme) 
        .then((res) => res.json())
        .then((data) => {
            cmp.themeDataMain = JSON.parse(JSON.stringify(data));
            cmp.themeCount = cmp.themeDataMain.length;
            cmp.themeData = cmp.themeDataMain.slice(0, 5);
        }); 

    

    cmp.columns_Clips = [
        { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
        //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
        { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
         
        { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
        //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
    ];
},

RenewablesEnergyPage1(cmp){
    cmp.isCompaniesGPO = true;
    cmp.isCompaniesCX = false;
    cmp.isintermediaryGpo = true;
    cmp.isintermediaryCX = false;
    cmp.isDeafultGrid = true;
    cmp.isCustomeExpManagement = false;
    cmp.isAdvisorTable = false;
    cmp.isIntractionTiles = false;
    cmp.isIntractionCard = true
    cmp.RenewablesEnergyPage3 = false;
   

    if(cmp.nvtrKaPage){
        //let myScrollDiv = cmp.template.querySelector(".clsScrollClass");
        //alert(myScrollDiv);
    }

   

    fetch(REP3Security) 
        .then((res) => res.json())
        .then((data) => {
            cmp.securityMainData = JSON.parse(JSON.stringify(data));
            cmp.securityCount = cmp.securityMainData.length;
            cmp.securityData = cmp.securityMainData.slice(0, 5);
        });     
        
    fetch(REP4Ideas) 
    .then((res) => res.json())
    .then((data) => {
        cmp.ideaDataMain = JSON.parse(JSON.stringify(data));        
        cmp.ideaCount = cmp.ideaDataMain.length;
        cmp.ideaData = cmp.ideaDataMain.slice(0, 5);
    }); 

    fetch(InvestorJSONData) 
    .then((res) => res.json())
    .then((data) => {
        cmp.investorDataMain = JSON.parse(JSON.stringify(data));
        cmp.InvestorsCount = cmp.investorDataMain.length;
        cmp.InvestorsData = cmp.investorDataMain.slice(0, 5);
    });

    fetch(ConsultantsJSONData) 
    .then((res) => res.json())
    .then((data) => {
        cmp.consultantsDataMain = JSON.parse(JSON.stringify(data));
        cmp.consultantsCount = cmp.consultantsDataMain.length;
        cmp.ConsultantsData = cmp.consultantsDataMain.slice(0, 5);
    });
        
    fetch(ESGAllDeals) 
        .then((res) => res.json())
        .then((data) => {
            cmp.dealDataMain = JSON.parse(JSON.stringify(data));
            cmp.dealCount = cmp.dealDataMain.length;
            cmp.data_deal = cmp.dealDataMain.slice(0, 5);
        }); 

    fetch(REGP4Company) 
        .then((res) => res.json())
        .then((data) => {
            cmp.companyDataMain = JSON.parse(JSON.stringify(data));
            cmp.companyCount = cmp.companyDataMain.length;
            cmp.companyData = cmp.companyDataMain.slice(0, 5);
        }); 
        
    fetch(ESGAllFinancialSponsors) 
        .then((res) => res.json())
        .then((data) => {
            cmp.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(data));
            cmp.FinancialSponsorCount = cmp.FinancialSponsorsDataMain.length;
            cmp.FinancialSponsorsData = cmp.FinancialSponsorsDataMain.slice(0, 5);
        });   
        
    fetch(ESGServiceProvider) 
        .then((res) => res.json())
        .then((data) => {
            cmp.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
            cmp.serviceProviderCount = cmp.serviceProviderDataMain.length;
            cmp.serviceProviderData = cmp.serviceProviderDataMain.slice(0, 5);
        });       

    fetch(REP4Clips) 
        .then((res) => res.json())
        .then((data) => {
            cmp.clipDataMain = JSON.parse(JSON.stringify(data));
            cmp.clipCount = cmp.clipDataMain.length;
            cmp.clipData = cmp.clipDataMain.slice(0, 5);
        }); 

    fetch(REP4Contacts) 
        .then((res) => res.json())
        .then((data) => {
            cmp.contactDataMain = JSON.parse(JSON.stringify(data));
            cmp.contactCount = cmp.contactDataMain.length;
            cmp.data_contact = cmp.contactDataMain.slice(0, 5);
        }); 

    fetch(ESGTheme) 
        .then((res) => res.json())
        .then((data) => {
            cmp.themeDataMain = JSON.parse(JSON.stringify(data));
            cmp.themeCount = cmp.themeDataMain.length;
            cmp.themeData = cmp.themeDataMain.slice(0, 5);
        }); 

    

    cmp.columns_Clips = [
        { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
        //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
        { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
         
        { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
        //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
    ];
},

TopAAACreditProducts(cmp){
    cmp.isCompaniesGPO = true;
    cmp.isCompaniesCX = false;
    cmp.isintermediaryGpo = true;
    cmp.isintermediaryCX = false;
    cmp.isDeafultGrid = true;
    cmp.isCustomeExpManagement = false;
    cmp.isAdvisorTable = false;
    cmp.isIntractionTiles = false;
    cmp.isIntractionCard = true
    cmp.RenewablesEnergyPage3 = false;
   

    if(cmp.nvtrKaPage){
        //let myScrollDiv = cmp.template.querySelector(".clsScrollClass");
        //alert(myScrollDiv);
    }

    fetch(ZeroDataJSON) 
    .then((res) => res.json())
    .then((data) => {
        cmp.clipDataMain = JSON.parse(JSON.stringify(data));
        cmp.clipCount = cmp.clipDataMain.length;
        cmp.clipData = cmp.clipDataMain.slice(0, 5);
    });

    fetch(REP3Security) 
        .then((res) => res.json())
        .then((data) => {
            cmp.securityMainData = JSON.parse(JSON.stringify(data));
            cmp.securityCount = cmp.securityMainData.length;
            cmp.securityData = cmp.securityMainData.slice(0, 5);
        });     
        
    fetch(REP4Ideas) 
    .then((res) => res.json())
    .then((data) => {
        cmp.ideaDataMain = JSON.parse(JSON.stringify(data));        
        cmp.ideaCount = cmp.ideaDataMain.length;
        cmp.ideaData = cmp.ideaDataMain.slice(0, 5);
    }); 

    fetch(InvestorJSONData) 
    .then((res) => res.json())
    .then((data) => {
        cmp.investorDataMain = JSON.parse(JSON.stringify(data));
        cmp.InvestorsCount = cmp.investorDataMain.length;
        cmp.InvestorsData = cmp.investorDataMain.slice(0, 5);
    });

    //fetch(ConsultantsJSONData) 
    fetch(ZeroDataJSON) 
    .then((res) => res.json())
    .then((data) => {
        cmp.consultantsDataMain = JSON.parse(JSON.stringify(data));
        cmp.consultantsCount = cmp.consultantsDataMain.length;
        cmp.ConsultantsData = cmp.consultantsDataMain.slice(0, 5);
    });
        
    fetch(ESGAllDeals) 
        .then((res) => res.json())
        .then((data) => {
            cmp.dealDataMain = JSON.parse(JSON.stringify(data));
            cmp.dealCount = cmp.dealDataMain.length;
            cmp.data_deal = cmp.dealDataMain.slice(0, 5);
        }); 

    fetch(REGP4Company) 
        .then((res) => res.json())
        .then((data) => {
            cmp.companyDataMain = JSON.parse(JSON.stringify(data));
            cmp.companyCount = cmp.companyDataMain.length;
            cmp.companyData = cmp.companyDataMain.slice(0, 5);
        }); 
        
    fetch(ESGAllFinancialSponsors) 
        .then((res) => res.json())
        .then((data) => {
            cmp.FinancialSponsorsDataMain = JSON.parse(JSON.stringify(data));
            cmp.FinancialSponsorCount = cmp.FinancialSponsorsDataMain.length;
            cmp.FinancialSponsorsData = cmp.FinancialSponsorsDataMain.slice(0, 5);
        });   
        
    fetch(ESGServiceProvider) 
        .then((res) => res.json())
        .then((data) => {
            cmp.serviceProviderDataMain = JSON.parse(JSON.stringify(data));
            cmp.serviceProviderCount = cmp.serviceProviderDataMain.length;
            cmp.serviceProviderData = cmp.serviceProviderDataMain.slice(0, 5);
        });   
   

    fetch(REP4Contacts) 
        .then((res) => res.json())
        .then((data) => {
            cmp.contactDataMain = JSON.parse(JSON.stringify(data));
            cmp.contactCount = cmp.contactDataMain.length;
            cmp.data_contact = cmp.contactDataMain.slice(0, 5);
        }); 

    fetch(ESGTheme) 
        .then((res) => res.json())
        .then((data) => {
            cmp.themeDataMain = JSON.parse(JSON.stringify(data));
            cmp.themeCount = cmp.themeDataMain.length;
            cmp.themeData = cmp.themeDataMain.slice(0, 5);
        }); 

         

    

    cmp.columns_Clips = [
        { label: 'Name', fieldName: 'entityTypeUrl',type: 'button', hideDefaultActions: true, cellAttributes: { class: 'slds-text-link slds-text-body_regular'}, typeAttributes: {label: {fieldName: 'entityType', }, variant:'base', name:'clipName', target: '_blank', tooltip: {fieldName: 'entityType'}}},  
        //{ label: 'Summary', fieldName: 'summary',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'summary' }, variant:'base', tooltip: { fieldName: 'summary' }, tooltip: { fieldName: 'summary' }},cellAttributes:{ class: 'text-black detail-text'}},   
        { label: 'Notes', fieldName: 'notes',hideDefaultActions: true, type: 'button', initialWidth:630, typeAttributes: { label: { fieldName: 'notes' }, tooltip: { fieldName: 'notes' }, variant:'base', tooltip: { fieldName: 'notes' }} ,cellAttributes:{ class: 'text-black detail-text'}},  
         
        { label: 'Date', fieldName: 'date',hideDefaultActions: true, type: 'button', initialWidth:120, initialWidth:120, typeAttributes: { label: { fieldName: 'date' }, tooltip: { fieldName: 'date' }, variant:'base', tooltip: { fieldName: 'date' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
        //{ label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button', typeAttributes: { label: { fieldName: 'tags' }, tooltip: { fieldName: 'tags' }, variant:'base', tooltip: { fieldName: 'tags' }} ,cellAttributes:{ class: 'text-black detail-text'}},   
    ];
}


}