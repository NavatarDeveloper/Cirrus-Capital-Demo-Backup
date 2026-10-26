import { LightningElement } from 'lwc';

export default class SDG_InformationWM extends LightningElement {
    columns_sdgInformation = [
        { label: 'Survey Name', fieldName: 'surveyNameUrl',hideDefaultActions: true, type: 'url',  typeAttributes: {label: {fieldName: 'surveyName', }, target: '_blank', tooltip: {fieldName: 'surveyName'}}},
        { label: 'Date Completed', fieldName: 'dateCompleted', type: 'text',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'dateCompleted',},variant:'base' , tooltip: {fieldName: 'dateCompleted'}}},
        { label: '1-Year ROI', fieldName: 'yearROI', type: 'text',hideDefaultActions: true,   cellAttributes: { class: 'slds-text-body_regular textColor text_des' },typeAttributes: {label: {fieldName: 'yearROI',},variant:'base' , tooltip: {fieldName: 'yearROI'}}},
        { label: 'ESG Score', fieldName: 'ESGScore', type: 'text',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'ESGScore',},variant:'base' ,name:'ESGScore', tooltip: {fieldName: 'ESGScore'}}},
        { label: 'Sharpe Ratio', fieldName: 'sharpeRatio', type: 'text',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'sharpeRatio',},variant:'base' ,name:'sharpeRatio', tooltip: {fieldName: 'sharpeRatio'}}},
        { label: 'Sector Focus', fieldName: 'sectorFocus', type: 'text',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'sectorFocus',},variant:'base' ,name:'sectorFocus', tooltip: {fieldName: 'sectorFocus'}}},
        { label: 'AUM ($B)', fieldName: 'AUMB', type: 'text',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'AUMB',},variant:'base' ,name:'AUMB', tooltip: {fieldName: 'AUMB'}}},
        { label: 'Management Fee (%)', fieldName: 'managementFee', type: 'text',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'managementFee',},variant:'base' ,name:'managementFee', tooltip: {fieldName: 'managementFee'}}},
        { label: 'Performance Fee (%)', fieldName: 'performanceFee', type: 'text',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'performanceFee',},variant:'base' ,name:'performanceFee', tooltip: {fieldName: 'performanceFee'}}},
        { label: 'Geographic Focus', fieldName: 'geographicFocus', type: 'text',hideDefaultActions: true,  cellAttributes: { class: 'slds-text-body_regular textColor' },typeAttributes: {label: {fieldName: 'geographicFocus',},variant:'base' ,name:'geographicFocus', tooltip: {fieldName: 'geographicFocus'}}},
        //{label: 'Log Notes',type: 'button', hideDefaultActions: true, fixedWidth: 85,cellAttributes: { alignment: 'center' },typeAttributes: {iconName: { fieldName: 'lognoteIcon'}, variant: 'base',name:'lognote', title: 'Log Note'}},                
    ];

    sdgInformationData = [
        {
            "surveyName": "Q4 2024 Hedge Fund Benchmarking",
            "surveyNameUrl": "https://cirruscapital.lightning.force.com/ArdiraSurvey/surveyResultReportAuraApp.app?logicalId=40e49422-ca5c-a309-3a0b-db0725e99e8a&recordId=a2a8c0000017wvE",
            "dateCompleted": "10/01/2025",
            "yearROI": "12%",
            "ESGScore": 85,
            "sharpeRatio": 2,
            "sectorFocus": "AI, Renewable Energy, Healthcare",
            "AUMB": 45,
            "managementFee": "2%",
            "performanceFee": "20%",
            "geographicFocus": "North America, Asia"
           },
           {
            "surveyName": "ESG Compliance & Impact Report",
            "surveyNameUrl": "www.google.com",
            "dateCompleted": "12/15/2024",
            "yearROI": "11%",
            "ESGScore": 90,
            "sharpeRatio": 1.9,
            "sectorFocus": "Renewable Energy, Green Bonds",
            "AUMB": 40,
            "managementFee": "1.30%",
            "performanceFee": "18%",
            "geographicFocus": "Europe, Asia"
           },
           {
            "surveyName": "Alternative Investments Assessment",
            "surveyNameUrl": "www.google.com",
            "dateCompleted": "11/20/2024",
            "yearROI": "13%",
            "ESGScore": 80,
            "sharpeRatio": 2,
            "sectorFocus": "Private Equity, Credit",
            "AUMB": 50,
            "managementFee": "1.60%",
            "performanceFee": "22%",
            "geographicFocus": "Global"
           },
           {
            "surveyName": "Institutional Investor Sentiment",
            "surveyNameUrl": "www.google.com",
            "dateCompleted": "10/30/2024",
            "yearROI": "10%",
            "ESGScore": 75,
            "sharpeRatio": 1.7,
            "sectorFocus": "Fixed Income, Commodities",
            "AUMB": 38,
            "managementFee": "1.40%",
            "performanceFee": "19%",
            "geographicFocus": "North America"
           },
           {
            "surveyName": "Volatility & Risk Management Review",
            "surveyNameUrl": "www.google.com",
            "dateCompleted": "09/25/2024",
            "yearROI": "9%",
            "ESGScore": 78,
            "sharpeRatio": 1.6,
            "sectorFocus": "Derivatives, Macro Strategies",
            "AUMB": 35,
            "managementFee": "1.20%",
            "performanceFee": "17%",
            "geographicFocus": "Europe, North America"
           },
           {
            "surveyName": "Q3 2024 Hedge Fund Performance",
            "surveyNameUrl": "www.google.com",
            "dateCompleted": "08/15/2024",
            "yearROI": "14%",
            "ESGScore": 82,
            "sharpeRatio": 2.1,
            "sectorFocus": "AI, Healthcare, Infrastructure",
            "AUMB": 48,
            "managementFee": "1.70%",
            "performanceFee": "21%",
            "geographicFocus": "Global"
           },
           {
            "surveyName": "Sustainable Investment Trends",
            "surveyNameUrl": "www.google.com",
            "dateCompleted": "10/07/2024",
            "yearROI":"10.50%",
            "ESGScore": 88,
            "sharpeRatio": 1.85,
            "sectorFocus": "ESG, Green Energy Funds",
            "AUMB": 42,
            "managementFee": "1.30%",
            "performanceFee": "18.50%",
            "geographicFocus": "Asia, North America"
           },
           {
            "surveyName": "Fund Liquidity & Redemption Policies",
            "surveyNameUrl": "www.google.com",
            "dateCompleted": "06/20/2024",
            "yearROI": "12.30%",
            "ESGScore": 79,
            "sharpeRatio": 1.75,
            "sectorFocus": "Multi-Strategy",
            "AUMB": 39,
            "managementFee": "1.50%",
            "performanceFee": "19.50%",
            "geographicFocus": "Europe, Asia"
           },
           {
            "surveyName": "LP Due Diligence Report",
            "surveyNameUrl": "www.google.com",
            "dateCompleted": "05/05/2024",
            "yearROI": "11.70%",
            "ESGScore": 81,
            "sharpeRatio": 1.95,
            "sectorFocus": "Credit, Fixed Income",
            "AUMB": 47,
            "managementFee": "1.40%",
            "performanceFee": "20%",
            "geographicFocus": "Global"
           },
           {
            "surveyName": "Q2 2024 Market Positioning Survey",
            "surveyNameUrl": "www.google.com",
            "dateCompleted": "04/18/2024",
            "yearROI": "13.50%",
            "ESGScore": 83,
            "sharpeRatio": 2,
            "sectorFocus": "AI, Commodities, Emerging Markets",
            "AUMB": 49,
            "managementFee": "1.60%",
            "performanceFee": "22.50%",
            "geographicFocus": "North America, Asia"
           }
    ]

    renderedCallback(){
       const style = document.createElement('style');
       style.innerHTML = `
       .textColor{
        color:#080707;
       }
       ` 
       this.template.querySelector('.main-container').appendChild(style);
    }

}