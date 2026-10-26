import { api, LightningElement, track } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class AdvisorsTablepere extends NavigationMixin(LightningElement) {
   
    // viewallPop(){
    //     var compDefinition = {
    //         componentDef: "c:viewAllPopupScreen",
    //         attributes: {
    //             propertyValue: "00",
    //         }
    //     };

    @api recordId;

    isHulian=false;
    isSenture=false;
    isChris=false;
    isRE = false;
    isDeal=false;
    isFund=false;
    isTheme=false;
    isModalNotification=false;
    isNoInraction=false;
    isSentureEarlyLook=false;
    isValue=true;
    isESGEnergy = false;

    connectedCallback(){
        //alert('RecordID....'+this.recordId);
        if(this.recordId=='0018c00002KHLpBAAX')
        {
            this.isHulian=true;
        }
        else if(this.recordId=='a0p8c000007rl23AAA'){
            this.isSentureEarlyLook=true;
        }
        else if(this.recordId=='003Ka000040FPRvIAO')
        {
            this.isChris=true;
        }

        else if(this.recordId=='a0p8c000007rmmsAAA' || this.recordId=='a0p8c000007sgM2AAI' || this.recordId == 'a0p8c00000COVh8AAH'){
            this.isESGEnergy=true;
        }

        else if(this.recordId=='a0p8c000007se6OAAQ' || this.recordId=='a0p8c00000Bd96UAAR' || this.recordId=='a0p8c00000Bd96VAAR'){
            this.isESGEnergyNew=true;
        }

        else if(this.recordId=='a0p8c00000B7CcYAAV'){
            this.isESGEnergyNew=true;
        }

        else if(this.recordId=='0018c00002TNXjcAAH')
        {
            this.isSenture=true;
        }
        else if(this.recordId=='0038c00002noffhAAA' ||this.recordId == '003Ka00003xx1QxIAI')
        {
            this.isChris=true;
        }
        else if(this.recordId=='0038c000039BjeIAAS')
        {
            this.isChris=true;
        }
        else if(this.recordId=='a0FKa00000Et3SYMAZ')
        {
            this.isRE=true;
        }
        else if(this.recordId=='001Ka00004Z52zRIAR')
        {
            this.isSenture = true;
        }
        //a0F8c00000o4SAKEA2 - Fund Deal 1 CLP User
        //a0F8c00000o4SAPEA2 - Direct Deal 1 CLP User
        else if(this.recordId=='a0F8c00000o4SAKEA2' || this.recordId=='a0F8c00000o4SAPEA2')
        {
            this.isDeal=true;
        }
        
        else if(this.recordId=='a0p8c000006BHWyAAO')
        {
            this.isTheme=true;
        }
        else if(this.recordId=='0018c00002eJMnmAAG')
        {
            this.isNoInraction=true;
        }
        else if(this.recordId=='a0F8c00000jfUxlEAE'){
            this.isProjectMozart=true;
        }

        else if(this.recordId=='a0p8c00000BV0buAAD'){
            this.isProjectMozart=true;
        }

        else if(this.recordId=='0018c00002j9AfwAAE'){
            //alert(this.recordId);
            this.isHulian=true;
        } 
                
        else{
            this.isHulian=true;
        }
    }
   
    viewallPop(){
        //alert(this.recordId);
        var compDefinition = {           
            componentDef: "c:viewAllPopupScreenRE",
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
    
    taskViewpopup(){
        const objChild = this.template.querySelector('c-view-Tasks-Pop');
        objChild.openModal();
    }

    callViewpopup(){
        const objChild = this.template.querySelector('c-view-Call-Popup');
        objChild.openModal();
    }

    meetingCallEmailViewpopupCarousal(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop-Carousal-R-E');
        objChild.openModal(this.recordId);
    }

    meetingCallEmailViewpopup_hl(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal(this.recordId);
    } 
    
    meetingCallEmailViewpopup(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_techExper(this.recordId);
    } 
    
    WilliamBlair(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_WilliamBlair(this.recordId);
    } 

    IndustryExpert(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_IndustryExpert(this.recordId);
    } 

    ConsultantInsights(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_ConsultantInsights(this.recordId);
    } 

    MeetingwithHoulihanLokey(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_MeetingwithHoulihanLokey(this.recordId);
    }

    EnergyConnect(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_EnergyConnect(this.recordId);
    }

    DiscussEnergyOpportunities(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_DiscussEnergyOpportunities(this.recordId);
    }

    EmailCheckingIn(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_EmailCheckingIn(this.recordId);
    }

    MarketUpdate(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_MarketUpdate(this.recordId);
    } 
    
    meetingCallEmailViewpopup_mm1(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_mm1(this.recordId);
    } 

    meetingCallEmailViewpopup_BPOTechExpert(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_BPOTechExpert(this.recordId);
    }
    
    meetingCallEmailViewpopup_CallWithPeterWalter(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_CallWithPeterWalter(this.recordId);
    }

    IntelCleanBayRenewables(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_IntelCleanBayRenewables(this.recordId);
    }

    meetingCallEmailViewpopup_mm(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_mm(this.recordId);
    }

    meetingCallEmailViewpopup_Discuss(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_xz(this.recordId);
    }
    handleNoteClick(){
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop');
        objChild.openModal(this.recordId);
        this.isNotification = false;
        
    }

    handleReviewNoteClick(){
        //alert("test");
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop-A-I');
        objChild.openModal(this.recordId);
        this.isNotification = false;
    }

    handleAddNoteClick(){
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop');
        objChild.openAddNoteModal(this.recordId);
        this.isNotification = false;
        
    }

    handleAddNoteClick_scoundTile(){
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop2');
        objChild.openAddNoteModal(this.recordId);
        this.isNotification = false;
        
    }

    handleNoteClickTask(){
        const objChild = this.template.querySelector('c-add-Notes-Popup');
        objChild.openModal();
        this.isNotification = false;
    }
    
    handleMettingClick(){
        const objChild = this.template.querySelector('c-meeting-start-note-popup');
        objChild.openModal();
        this.isNotification = false;
    }
    //add added by tushant for modal pop-up 29-12-2022
    handleMettingClick(){
        this.isModalNotification=true;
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
        this.template.querySelector('.main-Container').appendChild(style);
    } catch (err) {
        console.log(err)
    }

}

}