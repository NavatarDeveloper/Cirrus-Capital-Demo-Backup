import {  LightningElement,api, track } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class IntractionTiles2 extends NavigationMixin(LightningElement) {
    @api recordId;

    isHulian=false;   
    isOEP = false;
    isSenture=false;
    isTalkDesk=false;
    isBPOServices=false;
    isJohnsonControl=false;
    isCXTheme_CustomerExperienceManagement = false;
    isESGEnergy = false;
    isSentureEarlyLook = false;
    isPayrollBenefitsDeals = false;
    blacStoneOverview = false;
    connectedCallback(){
        // alert('RecordID....'+this.recordId);
        if(this.recordId=='a0C8a00000vStiYEAS')
        {
            this.isDeal_projectMetis=true;
        }

        else if(this.recordId=='a0O8a00000nEwvgEAC'){
            this.blacStoneOverview = true;
        }
        else if(this.recordId=='a0O8a00000iPLI4EAO'){
            this.isESGEnergy = true;
        }

        else if(this.recordId=='a0O8a00000kwvZVEAY' || this.recordId=='a0O8a00000oWXxhEAG' || this.recordId=='a0O8a00000rB6a0EAC'){
            this.isESG = true;
        }
        else if(this.recordId=='a0O8a00000nEwvgEAC'){
            this.isESG = true;
        }
        else if(this.recordId=='a0O8a00000l5BIpEAM') {
            this.isESGEnergyNew = true
        }
        else if(this.recordId=='a0O8a00000kqGH1EAM' || this.recordId=='a0O8a00000qKTm3EAG'){
            this.isSentureEarlyLook = true;
        }

        else if(this.recordId=='a0O8a00000krjzCEAQ'){
            this.isPayrollBenefitsDeals = true;
        }

        else if(this.recordId=='a0O8a00000ohHZIEA2'){
            //this.isPayrollBenefitsDeals = true;
            this.isSenture = true;
        }
        
       
        else{
            this.isHulian=true;
        }
    }
    isModalNotification=false;
     //add added by tushant for modal pop-up 29-12-2022
     handleMettingClick(){
        this.isModalNotification=true;
    }
   
    viewallPop(){
        var compDefinition = {
            componentDef: "c:viewAllPopupScreen",
            attributes: {
                propertyValue: "100",
                recordId:this.recordId,
                interaction:true,
            }
        };

        var encodedCompDef = btoa(JSON.stringify(compDefinition));
        this[NavigationMixin.Navigate]({
            type: 'standard__webPage',
            attributes: {
                url: '/one/one.app#' + encodedCompDef
            }
        });
        // .then(generatedUrl => {
        //     window.open(generatedUrl,  "_blank");
        // });  
    }

    handleAddNoteClick(){
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop');
        // objChild.openAddNoteModal(this.recordId);
        objChild.openModal(this.recordId);
        
        this.isNotification = false;
        
    }
    
    taskViewpopup(){
        const objChild = this.template.querySelector('c-view-Tasks-Pop');
        objChild.openModal();
    }

    taskViewpopup2(){
        const objChild = this.template.querySelector('c-view-Tasks-Pop');
        objChild.openModal(this.recordId);
    }

    handleNoClick(){
        this.isModalNotification=false;
    }
  
    handleYesClick(){
        var compDefinition = {
            componentDef: "c:allInteractions",
            attributes: {
                propertyValue: "500",
            }
        };
     
        var encodedCompDef = btoa(JSON.stringify(compDefinition));
        this[NavigationMixin.Navigate]({
            type: 'standard__webPage',
            attributes: {
                url: '/one/one.app#' + encodedCompDef
            }
        });
       
    }
   //add added by tushant for modal pop-up 29-12-2022

  
    

    updatesElonMusk(){
        const objChild = this.template.querySelector('c-view-meeting-call-email-pop-carousal');
        objChild.openModal(this.recordId);
    }
    IntelCleanBayRenewables(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal1(this.recordId);
    }

    MeetingwithHoulihanLokey(){
        const objChild = this.template.querySelector('c-view-meeting-call-email-pop-carousal');
        objChild.openModal(this.recordId);
    }

    EnergyConnect(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_EnergyConnect(this.recordId);
    }

    DiscussEnergyOpportunities(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_DiscussEnergyOpportunities(this.recordId);
    }

    callViewpopup(){
        const objChild = this.template.querySelector('c-view-Call-Popup');
        objChild.openModal();
    }
    
    meetingCallEmailViewpopup(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal(this.recordId);
    }

    meetingCallEmailViewpopup1(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal1(this.recordId);
    }

    meetingCallEmailViewpopup2(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal2(this.recordId);
    }

    meetingCallEmailViewpopup3(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal3(this.recordId);
    }

    meetingCallEmailViewpopup3a(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal3a(this.recordId);
    }

    WilliamBlair(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal(this.recordId);
    }

    IndustryExpert(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal2(this.recordId);
    }

    ProjectCapitol(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal(this.recordId);
    }

    kiaUpdateProjectCue(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal2(this.recordId); 
    }

    kiaUpdateProjectCue(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal2(this.recordId);
    }
   
    handleNoteClick(){
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop');
        objChild.openModal();
        this.isNotification = false;
        
    }
    handleNoteClickTask(){
        const objChild = this.template.querySelector('c-add-Notes-Popup');
        objChild.openModal();
        this.isNotification = false;
    }
    
   
//This fuction used for styling
renderedCallback() {
    console.log(this.isRendered);
    this.isRendered = true;
    const style = document.createElement('style');
    style.innerText = `.addMinus .slds-button{
            height:30px;
            width:30px;
            border: none;
        }
        .cls_butonSize1 .slds-button{
            white-space: nowrap !important;    
            padding: 0px 10px 2px !important;    
        }    
        .cls_butonSize1 lightning-primitive-icon{    
            display:flex;    
        }
        .radioBtnsInterExter .slds-form-element__label{
            display:none;
        }
        .radioBtns .slds-form-element__label{
            display:none;
        }
        .logcallbtn .slds-icon{
            fill:#0176d3;
        }
        .addMinus .slds-icon{
            fill: #0176d3;
        }
        .bg-color-blue .slds-icon{
            fill:#fff;
        }`;

    try {
        this.template.querySelector('.main-Container')?.appendChild(style);
    } catch (err) {
        console.log(err)
    }

}
}