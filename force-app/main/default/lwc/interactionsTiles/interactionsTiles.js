import { api, LightningElement, track } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class InteractionsTiles extends NavigationMixin(LightningElement) {
   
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
    //isChris=false;
    //isDeal=false;
    //isFund=false;
   // isTheme=false;
    isModalNotification=false;
    isNoInraction=false;
    //isSentureEarlyLook=false;
    isValue=true;
    //isESGEnergy = false;
    isPayrollBenefitsDeals = false;
    isHolihanLokeyEurope = false;
    isHolihanNorthAmerica = false;

    connectedCallback(){
        //alert('RecordID....'+this.recordId);
        if(this.recordId=='0018c00002KHLpBAAX')
        {
            this.isHulian=true;
        }
        else if(this.recordId=='a0p8c000007rkt5AAA'){
            this.isPayrollBenefitsDeals=true;
        }
        else if(this.recordId=='0018c00002TNXjcAAH')
        {
            this.isSenture=true;
        }
        else if(this.recordId=='0018c00002eJMnmAAG')
        {
            this.isNoInraction=true;
        }
        else if(this.recordId=='0018c00002j9AfwAAE'){
            //alert(this.recordId);
            this.isHolihanNorthAmerica=true;
        }  
        else if(this.recordId=='0018c00002j9AfxAAE'){
            //alert(this.recordId);
            this.isHolihanLokeyEurope=true;
        }
        else if(this.recordId=='a0p8c000007szbXAAQ'){
            //alert(this.recordId);
            this.isTechEnabled=true;
        }
        else if(this.recordId=='a0p8c00000BSToxAAH'){
            //alert(this.recordId);
            this.isCorpDevInvestmentOpportunity=true;
        }

        else if(this.recordId=='a0F8c00000jfUxkEAE'){
            //alert(this.recordId);
            this.isProjectWhitetail=true;
        }
    
        else{
            this.isHulian=true;
        }
    }
   
    viewallPop(){
        //alert(this.recordId);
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
    
    taskViewpopup(){
        const objChild = this.template.querySelector('c-view-Tasks-Pop');
        objChild.openModal();
    }

    callViewpopup(){
        const objChild = this.template.querySelector('c-view-Call-Popup');
        objChild.openModal();
    }

    meetingCallEmailViewpopupCarousal(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop-Carousal');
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
    
    ProjectCapitol(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_ProjectCapitol(this.recordId);
    } 
    
    kiaUpdateProjectCue(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_kiaUpdateProjectCue(this.recordId); 
    }

    DeloitteCirrusCapital(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_DeloitteCirrusCapital(this.recordId); 
    }

    PayrollConnect(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_PayrollConnect(this.recordId); 
    }

    meetingCallEmailViewpopup_mm(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_mm(this.recordId);
    }

    meetingCallEmailViewpopup_Discuss(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_xz(this.recordId);
    }

    CorpDevInvestmentOpportunity_intraction(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop-Carousal');
        objChild.openModal(this.recordId);
    }
    
    BusinessServiceGCAAltiumNews(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_BusinessServiceGCAAltiumNews(this.recordId);
    }
    
    EmailRECirrusCapital(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_EmailRECirrusCapital(this.recordId);
    }

    callPopup(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_callPopup(this.recordId);
    }

    handleNoteClick(){
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop');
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