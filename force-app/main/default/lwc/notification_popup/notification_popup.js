import { LightningElement, track, api } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { NavigationMixin } from 'lightning/navigation';
import State from '@salesforce/schema/Lead.State';
// debugger
// console.log("chech5",sessionStorage.appContextId)

export default class Notification_popup extends NavigationMixin(LightningElement) {

@track isModalOpen = false;
// JPMC demo: shows the Note Template picklist in the Events note pop-up (Home page only)
showNoteTemplate = true;



/*phase 2 */
    // clrChange(event){
    //     let bgWhite = this.template.querySelector('.clrChange');
    //     bgWhite.style.backgroundColor = "#fff";
    // }
/*phase 2 */
    clrChange(event){
    // const evt = event.currentTarget;
    // evt.parent.classList.add('red');
    let bgWhite = event.target.closest('.clrChange')
    bgWhite.classList.add('red');   
    }
    

    connectedCallback() {
        this.isModalOpen = true; 
        // console.log("check30",sessionStorage.getItem("appContextId"));
        let parentThis = this;
        window.addEventListener('keydown', function(e){
            if(e.key === 'Escape'){
                parentThis.closeModal();
            }
        });
    }

    closeModal() {
        // to close modal set isModalOpen tarck value as false
        
        this.isModalOpen = false;
    }

    handleNoteClick(event) {
        if(event.target.name == 'Introductory Discussion – Sterling Solutions Capital Raise & Market Insights'){
            this.isModalOpen = false;
            const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Home-Notification-Pop');
            objChild.openModalRoomCapital(this.recordId);  
        }

        else if(event.target.name == 'Intro Call – Cirrus Capital & Sterling Solutions'){
            this.isModalOpen = false;
            const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Home-Notification-Pop');
            objChild.openModalIntroCall(this.recordId);  
        }
        else{
            this.isModalOpen = false;
            const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Home-Notification-Pop');
            objChild.openModal(this.recordId);
        }
       
        //alert("EVENTS POPUP will appear at All Interaction Page, Check from dev's org");
    }

    handleNoteClickRefCitadel() {
        this.isModalOpen = false;
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Home-Notification-Pop');
        objChild.openModalRefCitadel(this.recordId);
    }


    modelpopup_clip(){
        this.isModalOpen = false;
        const objChild = this.template.querySelector('c-clip-View-Pop');
        objChild.openModal_Homeclips();
    }

    handleNoteClick2() {
        this.isModalOpen = false;
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop-Cirrus-Capital');
        objChild.openModel_CirrusCapital(this.recordId);
        //alert("EVENTS POPUP will appear at All Interaction Page, Check from dev's org");
    }

    handleNoteClick3() {
        this.isModalOpen = false;
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pops');
        objChild.openModel_IODraft(this.recordId);
        //alert("EVENTS POPUP will appear at All Interaction Page, Check from dev's org");
    }

    handleNoteClick_reviewTag() {
        this.isModalOpen = false;
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop-Tag');
        objChild.openModel_reviewTag(this.recordId);
        //alert("EVENTS POPUP will appear at All Interaction Page, Check from dev's org");
    }

    handleNotePopup() {       
        this.isModalOpen = false;
        const objChild = this.template.querySelector('c-add-Notes-Popup');
        objChild.openModal(this.recordId);
    }

    handleEventClick(){
        this.isModalOpen = false;
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal(this.recordId);     
    }

    handleTaskClick(event){
        // this.isModalOpen = false;
        // const objChild = this.template.querySelector('c-view-Tasks-Pop');
        // objChild.openModal(this.recordId);
        let bgWhite = event.target.closest('.clrChange')
        bgWhite.classList.add('red');   
        alert("TASK POPUP will appear at All Interaction Page, Check from dev's org");
    }

    handleAddTagClick(){
        // this.isModalOpen = false;
        // const objChild = this.template.querySelector('c-suggested-Tag-Notification');
        // objChild.openModal(this.recordId);
        alert("SUGGESTED TAGS Popup will appear at All Interaction Page, Check from dev's org");
        
    }
    
    handlesendEmailClick(){
        this.isModalOpen = false;
        const objChild = this.template.querySelector('c-send-Email-Popup');
        objChild.openModal(this.recordId);
    }
    
    firmRedirect(event){
        // var compDefinition = {
        //     componentDef: "c:account_insight",
        //     attributes: {
        //         propertyValue: "100",
        //     },
        // };
        // var encodedCompDef = btoa(JSON.stringify(compDefinition));
        // this[NavigationMixin.Navigate]({
        //     type: 'standard__webPage',
        //     attributes: {
        //         url: '/one/one.app#' + encodedCompDef
        //     }
        // }).then(generatedUrl => {
        //     window.open(generatedUrl , "_blank");
        // }); 

        // let bgWhite = event.target.closest('.clrChange')
        // bgWhite.classList.add('red');  
        alert("Redirect to Firm record page. Check in DEV's org"); 
    }

    showToast() {
        const event = new ShowToastEvent({
            title: 'Success!',
            variant: 'success',
            message: 'Your Notification has been Snoozed for a Day',
        });
        this.dispatchEvent(event);
        this.isModalOpen = false;
    }
    
    dismissNotification(event){
        let dismissnoti = event.target.closest('.dismiss_notificationcss')
        dismissnoti.classList.add('dynamicCSS');
    }

    viewallPop(){
        var compDefinition = {
            componentDef: "c:allInteractions",
            attributes: {
                propertyValue: "100",
                isModalOpen: true
            },
        };

        var encodedCompDef = btoa(JSON.stringify(compDefinition));
        this[NavigationMixin.GenerateUrl]({
            type: 'standard__webPage',
            attributes: {
                url: '/one/one.app#' + encodedCompDef
            }
        }).then(generatedUrl => {
            window.open(generatedUrl , "_blank");
        }); 
    }
    
    handleClipClick(event){
        var compDefinition = {
            componentDef: "c:clips",
            attributes: {
                propertyValue: "100",
                isModalOpen: true
            },
        };
        var encodedCompDef = btoa(JSON.stringify(compDefinition));
        this[NavigationMixin.GenerateUrl]({
            type: 'standard__webPage',
            attributes: {
                url: '/one/one.app#' + encodedCompDef
            }
        }).then(generatedUrl => {
            window.open(generatedUrl , "_blank");
        }); 

        let bgWhite = event.target.closest('.clrChange')
        bgWhite.classList.add('red');   
    }
    renderedCallback(){
        const style = document.createElement('style');
        style.innerText = ` lightning-layout.noti_back_clr.clrChange.slds-p-horizontal_small.slds-grid.slds-grid_vertical-align-center{
            justify-content: start !important;
        }
        .customBrandButton button.slds-button.slds-button_brand{
            white-space: nowrap;
        }
        `;
        try {
           this.template.querySelector('.main-Container-noti').appendChild(style);
       } catch (err) {
           console.log(err)
       }
    }
}