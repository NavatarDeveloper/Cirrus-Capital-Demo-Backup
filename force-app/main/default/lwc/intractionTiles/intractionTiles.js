import {  LightningElement,api, track } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class IntractionTiles extends NavigationMixin(LightningElement) {
    @api recordId;

    isHulian=false;   
    isOEP = false;
    isSenture=false;
    isTalkDesk=false;
    isBPOServices=false;
    isJohnsonControl=false;
    isBrillio=false;
    isCXTheme_CustomerExperienceManagement = false;
   

    connectedCallback(){
        if(this.recordId=='0018a000022hix4AAA'){
            this.isSenture=true;
        } 
        else if(this.recordId=='0018a00001vkThmAAE') {
            this.isSenture=true;
        } 

        else if(this.recordId=='0018a00001vQfT7AAK') {
            this.isOEP=true;
        }         
        else if(this.recordId=='a0O8a00000iQhjnEAC') {
            this.isBPOServices=true;
        } else if(this.recordId=='a0O8a00000iQhoTEAS') {
            this.isCXTheme_CustomerExperienceManagement=true;
        } else if(this.recordId=='0018a000026cSEAAA2') {
            this.isAccusiteSurgical=true;
        } else if(this.recordId=='0018a000026cafOAAQ') {
            this.isJohnsonControl =true;
        } else if(this.recordId=='a0C8a00000vStiYEAS') {
            this.isDeal_projectMetis=true;
        } else{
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

    handleAddNoteClick1(){
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop');
        // objChild.openAddNoteModal(this.recordId);
        objChild.openModal1(this.recordId);        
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

    callViewpopup(){
        const objChild = this.template.querySelector('c-view-Call-Popup');
        objChild.openModal();
    }
    
    meetingCallEmailViewpopup(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop-Carousal');
        objChild.openModal(this.recordId);
    }

    meetingCallEmailViewpopup1(){
        //const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop'); commented by raju 20/03/2023
        //objChild.openModal1(this.recordId); commented by raju 20/03/2023
        const objChild = this.template.querySelector('c-all-Interaction-View-Pop');
        objChild.displayCaraosal = true;//Added by LK on 2024-02-28 for M&A Urgent Demo Task
        objChild.openModal_carosal(this.recordId);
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
   
    handleNoteClick(){
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop');
        objChild.openModal(this.recordId);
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
        }
        .slds-popover.slds-popover_tooltip.slds-nubbin_bottom-left{background-color: #16325c !important;}`;

    try {
        this.template.querySelector('.main-Container')?.appendChild(style);
    } catch (err) {
        console.log(err)
    }

}
}