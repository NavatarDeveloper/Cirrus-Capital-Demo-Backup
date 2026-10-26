import { LightningElement,track } from 'lwc';
import { CloseActionScreenEvent } from 'lightning/actions';
import { NavigationMixin } from "lightning/navigation";

export default class OpportunityFundraisingTheme extends NavigationMixin(LightningElement) {
    @track isModalOpen = false;
    // @track isModalMeetingOpen = false;
    toggleIconName = 'utility:edit';
    valueStage = 'Legalclose';
    valueRel = 'user';
    
    handleToggleClick(event) {
        console.log("heeloo1")
        let id = Number(event.target.dataset.id);
        console.log("id",id)
        if(this.fundraising[id-1].istoggleVisible){
            this.fundraising[id-1].istoggleVisible = false;
            this.fundraising[id-1].toggleIconName = 'utility:edit';
            this.fundraising[id-1].readOnly = true;
            this.fundraising[id-1].editOnly = false;
            // this.fundraising[id-1].rowSpan = 1;
            // this.template.querySelector('.rowAdd').setAttribute('rowspan',1);
        }else{
            this.fundraising[id-1].istoggleVisible = true;
            this.fundraising[id-1].toggleIconName = 'utility:dash';
            // this.fundraising[id-1].rowSpan = 2;
            this.fundraising[id-1].readOnly = false;
            this.fundraising[id-1].editOnly = true;
        }
        console.log(this.fundraising, "chech ebe1");
    }


    toggleIconNameHeader = 'utility:edit';
    handleToggleHeaderClick(event) {
        if (this.toggleIconNameHeader === 'utility:edit') {
            this.toggleIconNameHeader = 'utility:dash';
            this.fundraising[0].toggleIconName = 'utility:dash';
            this.fundraising[0].editOnly = true;
            this.fundraising[0].readOnly = false;

            this.fundraising[1].toggleIconName = 'utility:dash';
            this.fundraising[1].editOnly = true;
            this.fundraising[1].readOnly = false;

            this.fundraising[2].toggleIconName = 'utility:dash';
            this.fundraising[2].editOnly = true;
            this.fundraising[2].readOnly = false;

            this.fundraising[3].toggleIconName = 'utility:dash';
            this.fundraising[3].editOnly = true;
            this.fundraising[3].readOnly = false;

            this.fundraising[4].toggleIconName = 'utility:dash';
            this.fundraising[4].editOnly = true;
            this.fundraising[4].readOnly = false;

            this.fundraising[5].toggleIconName = 'utility:dash';
            this.fundraising[5].editOnly = true;
            this.fundraising[5].readOnly = false;

            this.fundraising[6].toggleIconName = 'utility:dash';
            this.fundraising[6].editOnly = true;
            this.fundraising[6].readOnly = false;

            this.fundraising[7].toggleIconName = 'utility:dash';
            this.fundraising[7].editOnly = true;
            this.fundraising[7].readOnly = false;

            this.fundraising[8].toggleIconName = 'utility:dash';
            this.fundraising[8].editOnly = true;
            this.fundraising[8].readOnly = false;

            this.fundraising[9].toggleIconName = 'utility:dash';
            this.fundraising[9].editOnly = true;
            this.fundraising[9].readOnly = false;

            this.fundraising[10].toggleIconName = 'utility:dash';
            this.fundraising[10].editOnly = true;
            this.fundraising[10].readOnly = false;

            this.fundraising[11].toggleIconName = 'utility:dash';
            this.fundraising[11].editOnly = true;
            this.fundraising[11].readOnly = false;

            this.fundraising[12].toggleIconName = 'utility:dash';
            this.fundraising[12].editOnly = true;
            this.fundraising[12].readOnly = false;
 
        } else {
            this.toggleIconNameHeader = 'utility:edit';
            this.fundraising[0].toggleIconName = 'utility:edit';
            this.fundraising[0].editOnly = false;
            this.fundraising[0].readOnly = true;

            this.fundraising[1].toggleIconName = 'utility:edit';
            this.fundraising[1].editOnly = false;
            this.fundraising[1].readOnly = true;

            this.fundraising[2].toggleIconName = 'utility:edit';
            this.fundraising[2].editOnly = false;
            this.fundraising[2].readOnly = true;

            this.fundraising[3].toggleIconName = 'utility:edit';
            this.fundraising[3].editOnly = false;
            this.fundraising[3].readOnly = true;

            this.fundraising[4].toggleIconName = 'utility:edit';
            this.fundraising[4].editOnly = false;
            this.fundraising[4].readOnly = true;

            this.fundraising[5].toggleIconName = 'utility:edit';
            this.fundraising[5].editOnly = false;
            this.fundraising[5].readOnly = true;

            this.fundraising[6].toggleIconName = 'utility:edit';
            this.fundraising[6].editOnly = false;
            this.fundraising[6].readOnly = true;

            this.fundraising[7].toggleIconName = 'utility:edit';
            this.fundraising[7].editOnly = false;
            this.fundraising[7].readOnly = true;

            this.fundraising[8].toggleIconName = 'utility:edit';
            this.fundraising[8].editOnly = false;
            this.fundraising[8].readOnly = true;

            this.fundraising[9].toggleIconName = 'utility:edit';
            this.fundraising[9].editOnly = false;
            this.fundraising[9].readOnly = true;

            this.fundraising[10].toggleIconName = 'utility:edit';
            this.fundraising[10].editOnly = false;
            this.fundraising[10].readOnly = true;

            this.fundraising[11].toggleIconName = 'utility:edit';
            this.fundraising[11].editOnly = false;
            this.fundraising[11].readOnly = true;

            this.fundraising[12].toggleIconName = 'utility:edit';
            this.fundraising[12].editOnly = false;
            this.fundraising[12].readOnly = true;
        }
    }
    
    // enableEditMode(event){
    //     let idTd = event.target.dataset.id;
    //     idTd.editOnly = true;
    // }

   

    editIconShow(event){
        let id = Number(event.target.dataset.id);  
        if(this.fundraising[id-1].istoggleVisible){
            this.fundraising[id-1].istoggleVisible = true;
            this.fundraising[id-1].isShowEditIcon = false; 
        }else{
            this.fundraising[id-1].isShowEditIcon = true; 
        }     
    }

    editIconHide(event){
        let id = Number(event.target.dataset.id);  
        if(this.fundraising[id-1].istoggleVisible){
            this.fundraising[id-1].istoggleVisible = true;
            this.fundraising[id-1].isShowEditIcon = true; 
            // this.fundraising[id-1].rowSpan = 1;
            // this.template.querySelector('.rowAdd').setAttribute('rowspan',1);
        }else{
            this.fundraising[id-1].isShowEditIcon = false; 
        }    
    }


   
    // connectedCallback(){
    //     let iconShowHidetd = this.template.querySelector(".iconTd");
    //     iconShowHidetd.style
    // }

    
    get optionsRel() {
        return [
            { label: 'User', value: 'user' },
        ];
    }
    handleChangeRel(event) {
        this.valueRel = event.detail.valueRel;
    }

   
    get optionstage() {
        return [
            { label: 'Legal Close', value: 'Legalclose' },
        ];
    }
    handleChangeStage(event) {
        this.valueStage = event.detail.valueStage;
    }

    onClickLogACall(){
        const objChild = this.template.querySelector('c-view-call-popup');
        objChild.modal_opportunity();
    }

    onHandleClickEmail(){
        const objChild = this.template.querySelector('c-email-lwc');
        objChild.modal_email();
    }

    @track fundraising = [
        {
            id:1,
            toggleIconName: 'utility:edit',
            istoggleVisible: false,
            readOnly:true,
            editOnly:false,
            isShowEditIcon:false,
            rowSpan: 1,
            institution: "CalSTRS",
            fundraising:"Cirrus IR Fund IV - Calstrs",
            product:"Cirrus IR Fund IV",
            //user:"User",
            person:"Leonardo Meza Leonardo Meza",
            primaryContact:"Chris Ailman",
            consultant:"Cambridge Associates",
            stage:"Data Room Access",
            targetAmt: "55",
            reasonForDecline: 'utility:check',
            iconTitle: 'Check',
            onsiteDD: '',
            icBoardApproval:'',
            legalRequirements: '',
            date:"05/01/2023",
            dateEdit:"2023-05-01",
        },
        {
            id:2,
            toggleIconName: 'utility:edit',
            istoggleVisible: false,
            readOnly:true,
            editOnly:false,
            isShowEditIcon:false,
            rowSpan: 1,
            institution: "Saudi Arabia's Public Investment",
            fundraising:"Cirrus IR Eu Fund I – SAPI",
            product:"Cirrus IR Eu Fund I",
            //user:"User",
            person:"Praveen Joynathsing",
            primaryContact:"Sadhak Bindal",
            consultant:"AndCo Consulting",
            stage:"Data Room Access",
            targetAmt:"55",
            reasonForDecline: 'utility:check',
            iconTitle: '',
            onsiteDD: 'utility:check',
            icBoardApproval:'utility:check',
            legalRequirements: '',
            date:"05/03/2023",
            dateEdit:"2023-05-03",
        },
        {
            id:3,
            toggleIconName: 'utility:edit',
            istoggleVisible: false,
            readOnly:true,
            editOnly:false,
            isShowEditIcon:false,
            rowSpan: 1,
            institution: "CalSTRS",
            fundraising:"Senture – Calstrs",
            product:"Senture",
            //user:"User",
            person:"Christine Wilkinson",
            primaryContact:"Margot Wirth",
            consultant:"Cambridge Associates",
            stage:"Negotiating",
            targetAmt:"6",
            reasonForDecline: 'utility:check',
            iconTitle: 'Check',
            onsiteDD: 'utility:check',
            icBoardApproval:'utility:check',
            legalRequirements: 'utility:check',
            date:"",
            dateEdit:"",
        },
        {
            id:4,
            toggleIconName: 'utility:edit',
            istoggleVisible: false,
            readOnly:true,
            editOnly:false,
            isShowEditIcon:false,
            rowSpan: 1,
            institution: "North Carolina Retirement Systems",
            fundraising:"Cirrus IR Eu Fund I – NCRS",
            product:"Cirrus IR Eu Fund I",
            //user:"User",
            person:"Praveen Joynathsing",
            primaryContact:"Craig Demko",
            consultant:"AndCo Consulting",
            stage:"Data Room Access",
            targetAmt:"25",
            reasonForDecline: 'utility:check',
            iconTitle: 'Check',
            onsiteDD: 'utility:check',
            icBoardApproval:'utility:check',
            legalRequirements: '',
            date:"",
            dateEdit:"",
        },
        {   
            id:5,
            toggleIconName: 'utility:edit',
            istoggleVisible: false,
            readOnly:true,
            editOnly:false,
            isShowEditIcon:false,
            rowSpan: 1,
            institution: "CalSTRS",
            fundraising:"Cisive - Calstrs",
            product:"Cisive",
            //user:"User",
            person:"Leonardo Meza",
            primaryContact:"Scott Huckell",
            consultant:"Cambridge Associates",
            stage:"Due Diligence",
            targetAmt:"12",
            reasonForDecline: 'utility:check',
            iconTitle: 'Check',
            onsiteDD: 'utility:check',
            icBoardApproval:'utility:check',
            legalRequirements: '',
            date:"08/15/2023",
            dateEdit:"2023-08-15",
        },
        {   
            id:6,
            toggleIconName: 'utility:edit',
            istoggleVisible: false,
            readOnly:true,
            editOnly:false,
            isShowEditIcon:false,
            rowSpan: 1,
            institution: "Saudi Arabia's Public Investment",
            fundraising:"Cirrus IR Tech Fund II – SAPI",
            product:"Cirrus IR Tech Fund II",
            //user:"User",
            person:"Michael Callahan",
            primaryContact:"Sadhak Bindal",
            consultant:"AndCo Consulting",
            stage:"Data Room Access",
            targetAmt: "15",
            reasonForDecline: 'utility:check',
            iconTitle: '',
            onsiteDD: 'utility:check',
            icBoardApproval:'utility:check',
            legalRequirements: '',
            date:"",
            dateEdit:"",
        },
        {   
            id:7,
            toggleIconName: 'utility:edit',
            istoggleVisible: false,
            readOnly:true,
            editOnly:false,
            isShowEditIcon:false,
            rowSpan: 1,
            institution: "North Carolina Retirement Systems",
            fundraising:"Cirrus IR Growth Fund – NCRS",
            product:"Cirrus IR Growth Fund",
            //user:"User",
            person:"Michael Callahan",
            primaryContact:"Craig Demko",
            consultant:"AndCo Consulting",
            stage:"NDA Signed",
            targetAmt: "4",
            reasonForDecline: 'utility:check',
            iconTitle: 'Check',
            onsiteDD: '',
            icBoardApproval:'',
            legalRequirements: '',
            date:"",
            dateEdit:"",
        },
        {   
            id:8,
            toggleIconName: 'utility:edit',
            istoggleVisible: false,
            readOnly:true,
            editOnly:false,
            isShowEditIcon:false,
            rowSpan: 1,
            institution: "New York City Police Pension Fund",
            fundraising:"Cirrus IR Eu Fund I – NYC PPF",
            product:"Cirrus IR Eu Fund I",
            //user:"User",
            person:"Leonardo Meza",
            primaryContact:"Ally Prior",
            consultant:"Cambridge Associates",
            stage:"Due Diligence",
            targetAmt: "35",
            reasonForDecline: 'utility:check',
            iconTitle: 'Check',
            onsiteDD: 'utility:check',
            icBoardApproval:'utility:check',
            legalRequirements: '',
            date:"11/17/2023",
            dateEdit:"2023-11-17",
        },
        {   
            id:9,
            toggleIconName: 'utility:edit',
            istoggleVisible: false,
            readOnly:true,
            editOnly:false,
            isShowEditIcon:false,
            rowSpan: 1,
            institution: "North Carolina Retirement Systems",
            fundraising:"Cirrus IR Pre-IPO – NCRS",
            product:"Cirrus IR Pre-IPO",
            //user:"User",
            person:"Michael Callahan",
            primaryContact:"Craig Demko",
            consultant:"AndCo Consulting",
            stage:"NDA Signed",
            targetAmt: "5",
            reasonForDecline: 'utility:check',
            iconTitle: 'Check',
            onsiteDD: '',
            icBoardApproval:'',
            legalRequirements: '',
            date:"",
            dateEdit:"",
        },
        {   
            id:10,
            toggleIconName: 'utility:edit',
            istoggleVisible: false,
            readOnly:true,
            editOnly:false,
            isShowEditIcon:false,
            rowSpan: 1,
            institution: "Ohio Police & Fire Pension Fund",
            fundraising:"Cirrus IR Tech Fund II – Ohio PFPF",
            product:"Cirrus IR Tech Fund II",
            //user:"User",
            person:"Michele Chandler",
            primaryContact:"Edward C",
            consultant:"Cambridge Associates",
            stage:"Due Diligence",
            targetAmt: "25",
            reasonForDecline: 'utility:check',
            iconTitle: 'Check',
            onsiteDD: 'utility:check',
            icBoardApproval:'utility:check',
            legalRequirements: '',
            date:"11/21/2023",
            dateEdit:"2023-11-21",
        },
        {   
            id:11,
            toggleIconName: 'utility:edit',
            istoggleVisible: false,
            readOnly:true,
            editOnly:false,
            isShowEditIcon:false,
            rowSpan: 1,
            institution: "New York City Police Pension Fund",
            fundraising:"Mobile Communications America – NYC PPF",
            product:"Mobile Communications America",
            //user:"User",
            person:"Michele Chandler",
            primaryContact:"Adriana Gutierrez",
            consultant:"Cambridge Associates",
            stage:"Prospect",
            targetAmt: "11",
            reasonForDecline: '',
            iconTitle: 'Check',
            onsiteDD: '',
            icBoardApproval:'',
            legalRequirements: '',
            date:"11/29/2023",
            dateEdit:"2023-11-29",
        },
        {   
            id:12,
            toggleIconName: 'utility:edit',
            istoggleVisible: false,
            readOnly:true,
            editOnly:false,
            isShowEditIcon:false,
            rowSpan: 1,
            institution: "Ohio Police & Fire Pension Fund",
            fundraising:"Brillio Technologies – Ohio PFPF",
            product:"Brillio Technologies",
            //user:"User",
            person:"Michele Chandler",
            primaryContact:"Ally Prior",
            consultant:"Cambridge Associates",
            stage:"NDA Signed",
            targetAmt: "2",
            reasonForDecline: 'utility:check',
            iconTitle: 'Check',
            onsiteDD: '',
            icBoardApproval:'',
            legalRequirements: '',
            date:"12/07/2023",
            dateEdit:"2023-12-07",
        }
    ];



    column_clip = [
        { label: 'Clips', fieldName: 'entityTypeUrl', type: 'url', hideDefaultActions: true, typeAttributes: {label: {fieldName: 'entityType', }, target: '_blank', tooltip: {fieldName: 'entityType'}}},
        { label: 'Brief Summary', fieldName: 'briefType',type: 'text', hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'briefType' }, target: '_blank',variant: 'base', tooltip: { fieldName: 'briefType' }, title: { fieldName: 'briefType' }},cellAttributes:{ class: 'text-black'}},
    ];

    data_clip = [
        {entityType: 'Investor Insights', entityTypeUrl: 'https://navatar48--pocnew.sandbox.lightning.force.com/lightning/n/Clips', briefType: 'Co-Investment Intel for the Deal Team'},
        {entityType: 'CalSTRS', entityTypeUrl: 'https://navatar48--pocnew.sandbox.lightning.force.com/lightning/n/Clips', briefType: 'CalSTRS Insights'},
    ];

    data = [
        {Details: 'Meeting with Margot & Tiffany Black\nChristine and I met with Margot and Tiffany at their office in West Sacramento. First time meeting them after a few email exchanges and Zoom calls.\n\nMargot said their allocations to Private Equity Fund will be increased from $1250mn to $2000mn with a 12-month timeframe to commit all the funds.\n\nMargot indicate that their appetite for Co-Investments has increased, they\'re main interest is in manufacturing, retail, real estate and transportation.\n\nAdditional funds might become available as they’re looking to exit a few underperforming fund managers within the next 2 years, or earlier if they offload their fund investments earlier to another LP.\nThey want to hear about our next flagship fund as they’ve heard good things from other family office, they wouldn’t share who.', date: '03/08/2023', nameName: 'Quarterly Catchup with Calstrs'},
        {Details: 'Had a good introductory call with Jerome Flagstaff from Hardymon Family, who is the main point of contact.\n\nThe products of interest to him are Europe, GP secondaries, Infra, Life Sciences, and Liquid Loans. However, there is interest for Cirrus IR Fund IV.\n\nJermone indicated that they\'re starting to look for additional returns by doing Co-Investments in Tech companies.\n\nThere is also no interest for Real Estate, for the same reason.\nThey use Cambridge as an advisor and have a joint investment program in PE together with the Compagnia di San Paolo (managed by Fondaco, Davide Tinelli).\nTo follow up, meeting in Milan at the end of June.', date: '08/11/2022', nameName: 'Quarterly Catchup with CalstrsHandrymon / Cirrus IR introduction call'},
        {Details: 'Had a productive call with Margot at CalSTRS team Main discussion points: • We discussed Cirrus IR Fund III performance • We then discussed their possible commitment to Cirrus IR Fund IV Margot was happy with the performance of Fund III while had some concerns that there was too much exposure to the renewables sector. We then discussed their commitment to Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they’ve finished reviewing the first set of documents. Margot they they’re getting close to their allocation limits for private equity and needs to decide how much they can commit. The meeting ran over – most likely they will schedule a follow up next month', date: '01/10/2022', nameName: 'Discuss Fund IV and Fund III '},
        {Details: 'Attendees:\n- Teddy Hall\n- Gunar\n- Barbara\n- Anette\n\nDiscussion:\n- Ohio Police & Fire Pension Fund invested $40 m in Cirrus IR Fund VIII and are considering a reup for Cirrus IR Fund IV (already in their budget) in 2022.\n- Gunar has resigned for the 1st of October 2022 so hopefully he will be in a position to support us in his new role which will most likely be again on the investment side.\n- The invite was very much appreciated by them and certainly helps to deepen the relationship.', date: '01/10/2022', nameName: 'Quarterly Catchup'},
        {Details: 'Met with Margot to discuss our overall performance. Spent the first half of the meeting discussing our portfolio and investment pipeline. Margot was quite interested in the kind of companies we are targeting. She said that they are bring on a new investment officer focused on direct investments. I mentioned Polyzen and Cisive as examples of two innovating companies. Margot also mentioned that they are talking with Mercer Consulting to assist them with investments next year', date: '09/08/2022', nameName: 'Quarterly Catchup with Calstrs'},

    ];
    columns = [
        // { label: 'Type', initialWidth: 50, hideDefaultActions: true, type: 'text', sortable: false, cellAttributes: {alignment:'center', iconName: { fieldName: 'dynamicIcon' } } },
    
        { label: 'Date', fieldName: 'date', type: 'button', initialWidth: 90, sortable: false, hideDefaultActions: true ,class: { fieldName: 'slds-border_left'}, typeAttributes: {label: { fieldName: 'date', },  variant: 'base', tooltip: { fieldName: 'date' }, title: { fieldName: 'date' }},cellAttributes:{class:'text-decor-date text-truncate'}},
    
        { label: 'Subject', fieldName: 'name',  type: 'button',  hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'nameName', }, variant: 'base', name: 'callname', tooltip: { fieldName: 'nameName' , }},cellAttributes:{ class: 'text-decor-subject text-truncate text-decor'}},
    
        { label: 'Details', fieldName: 'Details', type: 'text', wrapText: true, hideDefaultActions: true, sortable: false, typeAttributes: {label: { fieldName: 'Details', },  variant: 'base', tooltip: { fieldName: 'Details' }, title: { fieldName: 'Details' }},cellAttributes:{ class: 'text-decor-details text-truncate'}},
    
        // { label: 'Participants', fieldName: 'participants', type: 'button',hideDefaultActions: true, variant: 'base',typeAttributes: {label: {fieldName: 'participants', }, variant: 'base',name:'participanttag', target: '_blank', tooltip: {fieldName: 'participants'}}, cellAttributes:{ class: 'text-decor-participants text-truncate text-decor'} },
        
        // { label: 'Tags', fieldName: 'tags',hideDefaultActions: true, type: 'button',variant: 'base',typeAttributes: {label: {fieldName: 'tags', }, variant: 'base',name:'participanttag',  target: '_blank', tooltip: {fieldName: 'tags'}}, cellAttributes:{ class: 'text-decor-tags text-truncate text-decor'} },
    ];

    handleClipsPopup() {
        this.isModalOpen=true;
        // const objChild = this.template.querySelector('c-opportunity-Fundraising-Clip-Popup');
        // objChild.openModal(this.recordId);
    }

    handleMeetingPopup() {
        this[NavigationMixin.GenerateUrl]({
            type: "standard__webPage",
            attributes: {
                url: 'https://navatar48.lightning.force.com/one/one.app#eyJjb21wb25lbnREZWYiOiJjOnZpZXdBbGxQb3B1cFNjcmVlbiIsImF0dHJpYnV0ZXMiOnsicHJvcGVydHlWYWx1ZSI6IjEwMCIsInJlY29yZElkIjoiYTBwM3QwMDAwMFk4aFVnQUFKIiwiaW50ZXJhY3Rpb24iOnRydWV9LCJzdGF0ZSI6e319',
            }
        }).then(url => {
            window.open(url, "_blank");
        });
    }

    closeModal() {
        this.isModalOpen=false;   
    }
    // closeModalMeeting() {
    //     this.isModalMeetingOpen=false;   
    // }

    renderedCallback(){
        const style = document.createElement('style');
        style.innerText = `.addMinusIcon .slds-button__icon{
            margin-right:0px;
            display:flex;
        }
        .addMinusIcon .slds-button{
            height: 24px;
            border-radius: 50%;
            width: 24px;
            background:none;
            border:none;
        }
        .custom_table .slds-form-element__label{
            display:none !important;
        }
        .custom_table .slds-textarea{
            min-height:120px !important;
        }
        .addMinus .slds-icon{
            fill: #0176d3;
        }
        .viewallScreen-datatable .slds-truncate .slds-button{
            text-align: left !important;
        }
        .border_bottom-none.slds-box{
            border-bottom:0px;
        }
        .border_top-none.slds-box{
            border-top:0px;
        }`;
        this.template.querySelector('.main-Container')?.appendChild(style);
    }
}