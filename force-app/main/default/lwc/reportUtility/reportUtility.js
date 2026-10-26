import { LightningElement } from 'lwc';
import Deal_Pipeline_Report from '@salesforce/resourceUrl/Deal_Pipeline_Report';
import PEDealPipelineReportV3pdf from '@salesforce/resourceUrl/PEDealPipelineReportV3';
//import PEDealPipelineReportV3Latest from '@salesforce/resourceUrl/PEDealPipelineReportV3Latest';
import dealPipelinePDF2 from '@salesforce/resourceUrl/dealPipelinePDF2'
import LastWeekActivitiesbyUser from '@salesforce/resourceUrl/LastWeekActivitiesbyUser';



export default class ReportUtility extends LightningElement {
    PE_Deal_Pipeline_V2URL = Deal_Pipeline_Report;
    PEDealPipelineReportV3_url = PEDealPipelineReportV3pdf;
    //PEDealPipelineReportV3Latest_url = PEDealPipelineReportV3Latest;
    PEDealPipelineReportV3Latest_url = dealPipelinePDF2;
    LastWeekActivitiesbyUser_url = LastWeekActivitiesbyUser;

   


    DataReport=[
        {Id:'1',Report: 'Deal Pipeline', description: 'Active deal pipline report with information about each deal. Intedend to be used during Monday Morning Meeting.',Url:this.PEDealPipelineReportV3Latest_url,isUrl:true },
        {Id:'2',Report: 'Fundraising Pipeline', description: 'Active Fundriaisng pipeline showing the acitve fundraising opportunities for the IR team.',Url:'#',isUrl:false },
        {Id:'3',Report: 'Deals by Bank', description: 'Displays the deals done within a certain timeframe by bank. Allows the firm to understand who their best sources are compared to other sources.',Url: '#',isUrl:false },
        {Id:'4',Report: 'Banker List', description: 'Report showing the list of bankers and the deals and activity that have been logged. Shows the strongest bankers.',Url:'#',isUrl:false },
        {Id:'5',Report: 'Activity Summary', description: 'Summary of activites within the last month.',Url:'#',isUrl:false },
        {Id:'6',Report: 'Last Week Activities by User', description: 'Report showing all of last week’s activities logged into Navatar by User.',Url:this.LastWeekActivitiesbyUser_url ,isUrl:true},
        {Id:'5',Report: 'Closed Won Deals', description: 'Report of all deals closed and wona dn the invetment amounts of those deals.',Url:'#',isUrl:false },
        {Id:'5',Report: 'Deals by Industry', description: 'Report showing the deals by industry and/or region.',Url:'#',isUrl:false },
    ];

    renderedCallback(){
        const style = document.createElement('style');
        style.innerText = `.clsTextEllipsis .slds-truncate {white-space: normal !important}`;
        this.template.querySelector('.clsMainContainer')?.appendChild(style);


    }

}