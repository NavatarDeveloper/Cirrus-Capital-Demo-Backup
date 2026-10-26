import { LightningElement, track, api } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import State from '@salesforce/schema/Lead.State';

export default class NavatarAcuityNotificationLwc extends NavigationMixin(LightningElement){
    @api recordId;
    @track isNotificationShow = false;
    isNotification = false;  
    isNotificationHeading = true;
    notificationHeading = '';
    isAddNoteButton = false;
    isEditNoteButton = false;
    showBadge = false;
    hideBadge = false;
    noDataDisplay = "No Data to Display"
    @track notifiy = ''; //------- for scroller behaviour according to screen height---------------- //
    //Notification - Popover
    showCustomNotification() {   
        this.isNotification = true;
        //-UI---------------- for scroller behaviour according to screen height------- //	
        console.log(((window.innerHeight)-(this.template.querySelector('.nofy-icon').getBoundingClientRect().bottom)));	
        this.notifiy = ((window.innerHeight)-(this.template.querySelector('.nofy-icon').getBoundingClientRect().bottom) -100);	
        const style = document.createElement('style');	
            style.innerText = `.notification-scroll{	
                max-height: ${this.notifiy}px !important;	
                overflow-y:auto !important;	
            }`

            this.template.querySelector('.main-cont').appendChild(style);	
        //-------------- for scroller behaviour according to screen height end---UI------------------------------------- //

        // UI change--for-notication-outside-click--------//
        setTimeout(() => {
            this.isNotificationShow = true;
        },100);
    }
  
    closeDialog() {
        this.isNotificationShow = false; // UI change--for-notication-outside-click--------//
        setTimeout(() => {
           this.check_n = false;
        },500 );
    }

    /*phase 2 */
    clrChange(event){
        let bgWhite = event.target.closest('.clrChange')
        bgWhite.classList.add('red');
    }

    // notification popup
    dismissNotification(event){
        let dismissnoti = event.target.closest('.dismiss_notificationcss')
        dismissnoti.classList.add('dynamicCSS');
    }

    /*phase 2 */
    showHideNotification(event){
        const element = this.template.querySelector('[data-id="showHideToggle_Id"]');
        element.classList.toggle('slds-hide');
    }

    handleNoteClick(){
         this.isModalOpen = false;
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop');
        objChild.openModal(this.recordId);
    }

    handleNoteClick(){
        this.isModalOpen = false;
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Notification-Pop');
        objChild.openModal(this.recordId);
    }

    handlesendEmailClick(){
        const objChild = this.template.querySelector('c-send-Email-Popup');
        objChild.openModal();
        this.isNotification = false;
    }

    handleNoteClickTask(){
        const objChild = this.template.querySelector('c-add-Notes-Popup');
        objChild.openModal();
        this.isNotification = false;
    }

    meetingCallEmailViewpopup_mm1(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal_mm1(this.recordId);
    } 

    // handleClipClick(){
    //     const objChild = this.template.querySelector('c-clip-Save-Popup');
    //     objChild.openModal();
    //     this.isNotification = false;
    // }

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

    handleHeadingClick() {

        if(this.recordId == 'a0p8c000007rmmsAAA'){
            const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
            objChild.openModal_EsgEnergy(this.recordId); 
        }

        else{
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: 'a0p8c000007sgM2AAI',
                    actionName: 'view',
                },
            });
        }
    }

    // openModal_EsgEnergy(){
    //     const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
    //     objChild.openModal(this.recordId); 
    // }

    connectedCallback(){  
        // UI change--for-notication-outside-click--------------------//
        let parentThis = this;
        this.template.addEventListener('click',function(e){ 
            console.log("@@@@@@@@check",e.target)            
            console.log(parentThis.isNotificationShow)
            if(!e.target.closest(".sec-notify") && parentThis.isNotificationShow){
                parentThis.closeDialog()  
                parentThis.check_n = true;
            } 
            else if(e.target.closest(".sec-notify")){
                parentThis.check_n = true;
            }  
            else{
                parentThis.check_n = false;
            }       
        }); 

        if(this.recordId=='a0p8c000007se6OAAQ') {
            this.isNotificationHeading = false;
            this.notificationHeading = false
            this.hideBadge = false;
            this.hideNotification = true;
            this.noDataDisplay = "No Notification"
        } 
        else if(this.recordId=='a0p8c000007sgM2AAI') {
            this.isNotificationHeading = false;
            this.notificationHeading = false
            this.hideBadge = false;
            this.hideNotification = true;
            this.noDataDisplay = "No Notification"
        }

        

        else if(this.recordId=='a0p8c00000B7CcYAAV'){
            this.notificationHeading = 'Lauren Murphy added new Interaction with Elon Musk'
            this.isAddNoteButton = true;
            this.isEditNoteButton = false;
            this.showBadge = true;
            this.hideNotification = false; 
        }

        else if(this.recordId=='a0p8c000007rmmsAAA'){
            this.notificationHeading = 'Christine Wilkinson added an interaction with Jim Tribe'
            this.isAddNoteButton = true;
            this.isEditNoteButton = false;
            this.showBadge = true;
            this.hideNotification = false; 
        }

        else if(this.recordId=='a0p8c00000Bd96UAAR' || this.recordId=='a0p8c00000Bd96VAAR'){
            this.notificationHeading = 'Discuss BPO Opportunities'
            this.isAddNoteButton = true;
            this.isEditNoteButton = false;
            this.showBadge = false;
            this.hideBadge = true;
            this.hideNotification = false;
        }
       
        else {
            this.notificationHeading = 'Discuss BPO Opportunities'
            this.isAddNoteButton = true;
            this.isEditNoteButton = false;
            this.showBadge = true;
            this.hideNotification = false;
        }


        document.addEventListener('click',function(e){ 
            setTimeout(() => {
                if(!parentThis.check_n){
                    console.log("@@@@@@@@check",e.target)            
                    console.log(parentThis.isNotificationShow)
                    if(parentThis.isNotificationShow){
                        parentThis.closeDialog()   
                    }   
                }
                else{
                    parentThis.check_n = false;
                }        
            });  
        } ); 
        // UI change-------end----------------------------------//
    }

    renderCallback() {
        const style = document.createElement('style');
    style.innerText = `
        .cls_butonSize1 .slds-button{
            white-space: nowrap !important;    
            padding: 0px 10px 2px !important;    
        }    
        `;

    try {
        this.template.querySelector('.main-cont').appendChild(style);
    } catch (err) {
        console.log(err)
    }
    }
}
// jagriti 11 -  nov