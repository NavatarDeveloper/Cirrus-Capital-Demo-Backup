import { LightningElement,track } from 'lwc';

export default class OpportunityFundraising extends LightningElement {
  
    toggleIconName = 'utility:edit';
    toggleIconNameView = 'utility:chevronright';
    valueStage = 'Legalclose';
    valueRel = 'user';
    
    handleToggleClick(event) {
        let id = Number(event.target.dataset.id);
        if(this.fundraising[id-1].istoggleVisible){
            this.fundraising[id-1].istoggleVisible = false;
            this.fundraising[id-1].toggleIconName = 'utility:edit';
            this.fundraising[id-1].readOnly = true;
            this.fundraising[id-1].editOnly = false;
            this.fundraising[id-1].rowSpan = 1;
        }else{
            this.fundraising[id-1].istoggleVisible = true;
            this.fundraising[id-1].toggleIconName = 'utility:ban';
            this.fundraising[id-1].rowSpan = 2;
            this.fundraising[id-1].readOnly = false;
            this.fundraising[id-1].editOnly = true;
            this.fundraising[id-1].istoggleVisibleView = false;
            this.fundraising[id-1].toggleIconNameView = 'utility:chevronright';

        }
    }

    handleToggleClickView(event) {
        let id = Number(event.target.dataset.id);
        if(this.fundraising[id-1].istoggleVisibleView){
            this.fundraising[id-1].istoggleVisibleView = false;
            this.fundraising[id-1].toggleIconNameView = 'utility:chevronright';
            this.fundraising[id-1].readOnly = true;
            this.fundraising[id-1].editOnly = false;
            this.fundraising[id-1].rowSpan = 1;
        }else{
            this.fundraising[id-1].istoggleVisibleView = true;
            this.fundraising[id-1].toggleIconNameView = 'utility:chevrondown';
            this.fundraising[id-1].rowSpan = 2;
            this.fundraising[id-1].istoggleVisible = false;
            this.fundraising[id-1].toggleIconName = 'utility:edit';
            this.fundraising[id-1].readOnly = true;
            this.fundraising[id-1].editOnly = false;
        }
    }

    handleClickSendEmail() {
        const objChild = this.template.querySelector('c-email-Lwc');
        objChild.openModal(this.recordId);
    }

    handleClick(){    
        this.publishEvent('Account.New_Fundraising');  
    }; 
    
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

    @track fundraising = [
        {
            id:1,
            toggleIconName: 'utility:edit',
            toggleIconNameView: 'utility:chevronright',
            istoggleVisible: false,
            istoggleVisibleView: false,
            readOnly:true,
            editOnly:false,
            rowSpan: 1,
            fundraising:"Cirrus IR Fund IV - Allianz",
            product:"Cirrus IR Fund IV",
            user:"User",
            person:"Leonardo Meza",
            primaryContact:"Chris Ailman",
            consultant:"Cambridge Associates",
            stage:"Data Room Access",
            targetAmt: "55",
            reasonForDecline: 'utility:check',
            onsiteDD: '',
            icBoardApproval: '',
            legalRequirements: '',
            iconTitle: 'Check',
            date:"05/01/2023"
        },
        {
            id:2,
            toggleIconName: 'utility:edit',
            toggleIconNameView: 'utility:chevronright',
            istoggleVisible: false,
            istoggleVisibleView: false,
            readOnly:true,
            editOnly:false,
            rowSpan: 1,
            fundraising:"VertexOne – Allianz",
            product:"VertexOne",
            user:"User",
            person:"Christine Wilkinson",
            primaryContact:"Margot Wirth",
            consultant:"Cambridge Associates",
            stage:"Negotiating",
            targetAmt:"6",
            reasonForDecline: 'utility:check',
            onsiteDD: 'utility:check',
            icBoardApproval: 'utility:check',
            legalRequirements: '',
            iconTitle: 'Check',
            date:"05/03/2023",
        },
        {
            id:3,
            toggleIconName: 'utility:edit',
            toggleIconNameView: 'utility:chevronright',
            istoggleVisible: false,
            istoggleVisibleView: false,
            readOnly:true,
            editOnly:false,
            rowSpan: 1,
            fundraising:"CommerceHub – Allianz",
            product:"CommerceHub",
            user:"User",
            person:"Leonardo Meza",
            primaryContact:"Scott Huckell",
            consultant:"Cambridge Associates",
            stage:"Due Diligence",
            targetAmt:"12",
            reasonForDecline: 'utility:check',
            onsiteDD: 'utility:check',
            icBoardApproval: 'utility:check',
            legalRequirements: '',
            iconTitle: 'Check',
            date:"08/15/2023"
        },
        {
            id:4,
            toggleIconName: 'utility:edit',
            toggleIconNameView: 'utility:chevronright',
            istoggleVisible: false,
            istoggleVisibleView: false,
            readOnly:true,
            editOnly:false,
            rowSpan: 1,
            fundraising:"Cirrus IR Eu Fund I – Allianz",
            product:"Cirrus IR Eu Fund I",
            user:"User",
            person:"Leonardo Meza",
            primaryContact:"Ally Prior",
            consultant:"Cambridge Associates",
            stage:"Due Diligence",
            targetAmt:"35",
            reasonForDecline: 'utility:check',
            onsiteDD: 'utility:check',
            icBoardApproval: 'utility:check',
            legalRequirements: '',
            iconTitle: 'Check',
            date:"11/17/2023"
        },
        {   
            id:5,
            toggleIconName: 'utility:edit',
            toggleIconNameView: 'utility:chevronright',
            istoggleVisible: false,
            istoggleVisibleView: false,
            readOnly:true,
            editOnly:false,
            rowSpan: 1,
            fundraising:"Cirrus IR Tech Fund II – Allianz",
            product:"Cirrus IR Tech Fund II",
            user:"User",            
            person:"Michele Chandler",
            primaryContact:"Edward C",
            consultant:"Cambridge Associates",
            stage:"Due Diligence",
            targetAmt:"25",
            reasonForDecline: 'utility:check',
            onsiteDD: 'utility:check',
            icBoardApproval: 'utility:check',
            legalRequirements: '',
            iconTitle: 'Check',
            date:"11/21/2023"
        },
        {   
            id:6,
            toggleIconName: 'utility:edit',
            toggleIconNameView: 'utility:chevronright',
            istoggleVisible: false,
            istoggleVisibleView: false,
            readOnly:true,
            editOnly:false,
            rowSpan: 1,
            fundraising:"Mobile Communications America – Allianz",
            product:"Mobile Communications America",
            user:"User",            
            person:"Michele Chandler",
            primaryContact:"Adriana Gutierrez",
            consultant:"Cambridge Associates",
            stage:"Prospect",
            targetAmt: "11",
            reasonForDecline: '',
            onsiteDD: '',
            icBoardApproval: '',
            legalRequirements: '',
            iconTitle: 'Check',
            date:"11/29/2023"
        },
        {   
            id:7,
            toggleIconName: 'utility:edit',
            toggleIconNameView: 'utility:chevronright',
            istoggleVisible: false,
            istoggleVisibleView: false,
            readOnly:true,
            editOnly:false,
            rowSpan: 1,
            fundraising:"Brillio Technologies – Allianz",
            product:"Brillio Technologies",
            user:"User",
            person:"Michele Chandler",
            primaryContact:"Ally Prior",
            consultant:"Cambridge Associates",
            stage:"NDA Signed",
            targetAmt: "2",
            reasonForDecline: 'utility:check',
            onsiteDD: '',
            icBoardApproval: '',
            legalRequirements: '',
            iconTitle: 'Check',
            date:"12/07/2023"
        }
    ];

    renderedCallback(){
        const style = document.createElement('style');
        style.innerText = `.addMinusIcon .slds-button__icon{
            margin-right:0px;
            display:flex;
        }
        .addMinusIcon .slds-button{
            height: 35px;
            border-radius: 50%;
            width: 35px;
            border:none;
        }
        .addMinusIcon .slds-button:focus{
            border:none;
            box-shadow:none;
        }
        .custom_table .slds-form-element__label{
            display:none !important;
        }
        .custom_table .slds-textarea{
            min-height:120px !important;
        }
        .addMinus .slds-icon{
            fill: #0176d3;
        }`;
        this.template.querySelector('.main-Container')?.appendChild(style);
    }
}