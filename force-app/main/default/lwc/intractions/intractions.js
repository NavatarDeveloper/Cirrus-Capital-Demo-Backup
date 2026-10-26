import { api, LightningElement, track } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class Intractions extends NavigationMixin(LightningElement) {
   
    // viewallPop(){
    //     var compDefinition = {
    //         componentDef: "c:viewAllPopupScreen",
    //         attributes: {
    //             propertyValue: "00",
    //         }
    //     };

    @api recordId;

    isHulian=false;
    isCalstrs=false;
    isSenture=false;
    isChris=false;
    isDeal=false;
    isFund=false;
    isTheme=false;
    isTiffanyBlack=false;
    isClstrEurope = false;
    isCalstrsDot = false;
    connectedCallback(){
        // alert('RecordID....'+this.recordId);
        if(this.recordId=='a0B3t00000eeYQwEAM') // if(this.recordId=='0013t00002dRdeQAAS' || this.recordId=='a0B3t00000eeYQwEAM')
        {
            this.isHulian=true;
        }
        else if(this.recordId=='0013t00002dRdeQAAS') 
        {
            this.isCalstrs=true;
        }
        else if(this.recordId=='0018c00002TNXjcAAH')
        {
            this.isSenture=true;
        }
        else if(this.recordId=='0033t0000486eozAAA')
        {
            this.isChris=true;
        }
        else if(this.recordId=='a0D3t000016j1R4EAI')
        {
            this.isDeal=true;
        }
        else if(this.recordId=='0013t00002clcS4AAI') {
            this.isCambridgeAssociates=true;
        }
        else if(this.recordId=='a0p3t00000VlvRnAAJ') {
            this.isESG=true;
        }
        else if(this.recordId=='0033t000048tdppAAA') {
            this.isMargot=true;
        }
        else if(this.recordId=='0033t00004A7Kc8AAF'){
            this.isTiffanyBlack = true;
        }
        else if(this.recordId=='0013t00002gonbqAAA'){
            this.isClstrEurope = true;
        }
        else if(this.recordId=='0013t00002hlcTYAAY'){
            this.isCalstrsDot = true;
        }
        else if(this.recordId=='a0p3t00000Zzb6WAAR'){
            this.isTop100Intuitional = true;
        }
        else{
            this.isDeal=true;
        }
    }
   
    viewallPop(){
        //alert(this.recordId)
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
        }).then(generatedUrl => {
            window.open(generatedUrl,  "_blank");
        });  
    }
    
    taskViewpopup(){
        const objChild = this.template.querySelector('c-view-Tasks-Pop');
        objChild.openModal();
    }

    callViewpopup(){
        const objChild = this.template.querySelector('c-view-Call-Popup');
        objChild.openModal();
    }
    
    meetingCallEmailViewpopup(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal();
    }

    WarmHolidayGreetingsCarousal(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop-Carousal');
        objChild.openModal(this.recordId);
    }
    

    meetingCallEmailViewpopup2(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal2();
    }

    meetingCallEmailViewpopup3(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal3();
    }
   
    handleNoteClick(){
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop');
        objChild.openModal(this.recordId);
        this.isNotification = false;
        
    }

    handleAddNoteClick(){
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
        .slds-popover.slds-popover_tooltip.slds-nubbin_bottom-left{background-color: #16325c !important;}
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