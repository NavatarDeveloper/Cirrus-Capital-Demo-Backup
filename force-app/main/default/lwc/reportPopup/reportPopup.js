import { api, LightningElement, wire } from 'lwc';
import { CloseActionScreenEvent } from 'lightning/actions';
// import Banker_Summary_v3 from '@salesforce/resourceUrl/Banker_Summary_v3';
// import Bank_Summary_v3	 from '@salesforce/resourceUrl/Bank_Summary_v3'; // changes for new report
import BankerSummaryv5 from '@salesforce/resourceUrl/BankerSummaryv5';
import BankOnePagerv5	 from '@salesforce/resourceUrl/BankOnePagerv5';
import PEHoulihanLokeySummarypdf from '@salesforce/resourceUrl/PEHoulihanLokeySummary';
import PEChrisPowersSummaryPDF from '@salesforce/resourceUrl/PEChrisPowersSummary';
import PEHoulihanLokeySummaryLatest from '@salesforce/resourceUrl/PEHoulihanLokeySummaryLatest';
import PEChrisPowersSummaryLatest from '@salesforce/resourceUrl/PEChrisPowersSummaryLatest';
import MnAOneEquityPartnerssummaryV3A from '@salesforce/resourceUrl/MnAOneEquityPartnerssummaryV3A';
import CirrusIRMargotWirthSummaryV2New from '@salesforce/resourceUrl/CirrusIRMargotWirthSummaryV2New';
import GoldmanSachsSummary from '@salesforce/resourceUrl/GoldmanSachsSummary';
import LindsayMcCrackenSummary from '@salesforce/resourceUrl/LindsayMcCrackenSummary';

import PE_Deal_Pipeline_V2 from '@salesforce/resourceUrl/PE_Deal_Pipeline_V2';

import {CurrentPageReference} from 'lightning/navigation';

export default class ReportPopup extends LightningElement {
    Banker_Summary_v3URL = BankerSummaryv5;
    Bank_Summary_v3URL	=BankOnePagerv5;
    PEHoulihanLokeySummary_url = PEHoulihanLokeySummarypdf;
    PEChrisPowersSummary_url = PEChrisPowersSummaryPDF;
    PEHoulihanLokeySummaryLatest_url = PEHoulihanLokeySummaryLatest;
    PEChrisPowersSummaryLatest_url = PEChrisPowersSummaryLatest;
    MnAOneEquityPartnerssummaryV3A_url = MnAOneEquityPartnerssummaryV3A;
    CirrusIRMargotWirthSummaryV2New_URL = CirrusIRMargotWirthSummaryV2New;
    GoldmanSachsSummary_URL = GoldmanSachsSummary;
    LindsayMcCrackenSummary_URL = LindsayMcCrackenSummary;
    

    @wire(CurrentPageReference)
    getStateParameters(currentPageReference) {
        if (currentPageReference) {
            this.recordId = currentPageReference.state.recordId;
        }
    }
    
    @api recordId;

    connectedCallback() {
        // alert(this.recordId);
        if(this.recordId=='0018c00002KHLpBAAX' )
        {
            //alert(this.Bank_Summary_v3URL);
            this.DataReport=[
                {Id:'1',Report: 'Deal Sourced Summary', description: 'A report just looking at all of the deals that have been sourced with insights into each deal.',Url:'#' ,isUrl:false},
                {Id:'2',Report: 'Intermediary Summary', description: 'Comprehensive report displaying the deals, activities, and information for each intermediary. ',Url:this.PEHoulihanLokeySummaryLatest_url,isUrl:true },
                {Id:'3',Report: 'Activity Summary by Contact', description: 'Report that shows a list of activiites organized by intermediary contacts to display the activty that we have had with each of them.',Url: '#',isUrl:false },
            ];
        }
        else if(this.recordId=='0018c00002TNXjcAAH')
        {
            this.DataReport=[
                {Id:'1',Report: 'Company Profile', description: 'One pager for the company showing details and any interactions that we have had. Inteded to be a tear sheet to share with the team to make a choice to pursue or not.',Url:'#' ,isUrl:false},
         ];
        }
        else if(this.recordId=='0038c00002noffhAAA')
        {
            this.DataReport=[
                {Id:'1',Report: 'Contact Profile', description: 'One pager showing the contact details and other information.',Url:this.PEChrisPowersSummaryLatest_url,isUrl:true},    //this.Banker_Summary_v3URL 
                {Id:'2',Report: 'Activity Summary', description: 'strictly an activity sumamry with activites across all time for a contact.',Url:'#',isUrl:false},
         ];
        }
        else if(this.recordId=='0018c00002q9yZTAAY')
        {
            this.DataReport=[
                {Id:'1',Report: 'Account Summary', description: 'Profile of a marketing target such as a private equity firm that includes our interaction history and deals we have marketed to them.',Url:this.MnAOneEquityPartnerssummaryV3A_url,isUrl:true},    //this.Banker_Summary_v3URL 
                {Id:'2',Report: 'Company Profile', description: 'One pager for the company showing details and any interactions that we have had. Inteded to be a tear sheet to share with the team to make a choice to pursue or not.',Url:'#',isUrl:false},
                {Id:'3',Report: 'Activity summary', description: 'report that shows all interactions across all time for the account.',Url:'#',isUrl:false},
                {Id:'4',Report: 'Target Summary', description: 'Profile including how many Deals they have been targeted on and the result.',Url:'#',isUrl:false},
         ];
        }
        else if(this.recordId=='0038c00003M3Cy9AAF')
        {
            this.DataReport=[
                {Id:'1',Report: 'Contact Profile', description: 'One pager showing the contact details and other information.',Url:this.CirrusIRMargotWirthSummaryV2New_URL,isUrl:true},    //this.Banker_Summary_v3URL 
                {Id:'2',Report: 'Activity Summary', description: 'Activity summary',Url:'#',isUrl:false},
         ];
        }


        // Goldman Sachs Summary

        else if(this.recordId=='0018c000031nka7AAA')
            {
                this.DataReport=[
                    {Id:'1',Report: 'Goldman Sachs Summary',Url:this.GoldmanSachsSummary_URL, isUrl:true},
             ];
            }

            // LindsayMcCrackenSummary

            else if(this.recordId=='0038c00003WG2n4AAD')
                {
                    this.DataReport=[
                        {Id:'1',Report: 'Lindsay McCracken Summary',Url:this.LindsayMcCrackenSummary_URL, isUrl:true},
                 ];
                }

    }

    @api invoke () { 

        // alert(this.recordId); 
        
        } 

    DataReport=[ 
    ];

    renderedCallback(){

        console.log(this.isRendered);
        let popupSize = document.createElement('style');

        popupSize.innerText = `.uiModal--medium .modal-container {
                                width: 40%;!important}
                                .quick-actions-panel{overflow-y:hidden !important}
                                @media only screen and (max-width : 1025px){
                                    .listdiv .slds-modal__content{
                                        max-height:300px !important;
                                    }`;
            this.template.querySelector('.listdiv').appendChild(popupSize);              
    }
    closeModal() {
        this.dispatchEvent(new CloseActionScreenEvent());        
    }
}