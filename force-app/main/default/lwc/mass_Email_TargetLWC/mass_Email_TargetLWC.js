import { LightningElement, api, wire,track } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
//import getDealName from "@salesforce/apex/MassEmailTargetLWC.getDealName";
//import getEmailLimit from "@salesforce/apex/MassEmailTargetLWC.getEmailLimit";
//import sendMassMail from "@salesforce/apex/MassEmailTargetLWC.sendMassMail";
//import checkRemoteSiteSetting from "@salesforce/apex/RemoteSiteSettingUtility.checkRemoteSiteSetting";
import FORM_FACTOR from '@salesforce/client/formFactor';//Added by Lakshya on 2021-12-21 to resolve 00030364

export default class Mass_Email_TargetLWC extends NavigationMixin(LightningElement) {
bCCMeOnOne=false;
useMySignature=false;
storeAsAnActivity=true;
@api recordId;
isLoading=false;
rssName = 'Email_Target';
fixedSelectedFieldsApiName = ['Contact:Name:Full Name:string', 'Contact:AccountId:Account Name:reference'];
defaultDataString =['Contact:Name:Full Name:string','Contact:AccountId:Account Name:reference','navmnaI__Target__c:Name:Target Name:string','navmnaI__Target__c:navmnaI__Stage__c:Stage:picklist','navmnaI__Contact_Role__c:navmnaI__Role__c:Role:picklist','navmnaI__Contact_Role__c:navmnaI__IsPrimary__c:Primary:boolean','Contact:Email:Email:email','navmnaI__Contact_Role__c:navmnaI__Last_Mass_Email__c:Last Mass Email:datetime'];
dealName;
currentPage = 'filter';
selectedTemplate = [];  
selectedrows=[];
filterObj={};
tempIds=[];
emailPreviewRecipient='';
isSectionVisible = true;
objApiNamesList = ['Account', 'Contact', 'navmnaI__Target__c', 'navmnaI__Contact_Role__c'];

/*returns and key value presend in url*/
getUrlParamValue(url, key) {
    return new URL(url).searchParams.get(key);
}

get currentpagemsg() {
    if (this.currentPage == 'filter') {
        return '1. Specify the recipients to include';
    } else if (this.currentPage == 'Email Template') {
        return '2. Select an email template';
    } else {
        return '3. Review and confirm';
    }
}
/*Purpose:  */
get enablePrevious() {
    return this.currentPage == 'filter' ? false : true;
}
/*Purpose: */
get disableNextbutton() {
    return false;//modified to enable the next button
    /*
    if (this.currentPage == 'filter' && this.selectedrows.length==0) {
        return true;
    } else if (this.currentPage == 'Email Template' && this.selectedTemplate == '') {
        return true;
    }
    else return false;*/
}
get nextbuttonTitle() {
    if (this.currentPage == 'filter' || this.currentPage == 'Email Template')
        return 'Next';
    else
        return 'Send';
}
get isfilterPage() {
    return this.currentPage == 'filter';
}
get istemplatePage() {
    return this.currentPage == 'Email Template';
}
get isreviewPage() {
    return this.currentPage == 'Review Page';

}

//Added by Lakshya on 2021-12-21 to resolve 00030364
/* Checks if the device being used is a mobile */
get isMobile(){
    return FORM_FACTOR == 'Small';
}

/*Purpose: handles action on next/Send button click*/
nextSetup() {
    if(this.currentPage == 'Review Page'){
    this.isLoading=true;
        this.sendMail();
    }
    else if(this.selectedrows.length>4999){
            const event = new ShowToastEvent({
                "title": "Error",
                "message": "Please select less than 5000 contacts",
                "variant": "error"
            });
            this.dispatchEvent(event);
    }
    else{
        this.currentPage = this.currentPage == 'filter' ? 'Email Template' : 'Review Page';
        if(this.currentPage=='Email Template'){
        this.template.querySelector('[data-id="filterpg"]').style.display='none';
        //this.template.querySelector('[data-id="tempPage"]').style.display='';
        }
        /*if(this.currentPage=='Review Page'){
        this.template.querySelector('[data-id="tempPage"]').style.display='none';
        this.template.querySelector('[data-id="revPage"]').style.display='';
        }*/
    }
}

/*this method checks ther remaining email limit and sends email if case of no issues*/
sendMail(){
    var conIds='';
    var conRoles='';
    var RemainingEmailLimit=0; 
    /*
    getEmailLimit()
    .then(result => {                            
        var limtresult="";                          
        limtresult=result.replace(/\&lt\;/g,'<').replace(/\&lt\;/g,'<').replace(/\&gt\;/g,'>').replace(/\&amp\;/g,'&').replace(/&#39;/g, "'").replace(/\&quot\;/g, '"');                
        
        var Maildata=JSON.parse(limtresult);  
        console.log('Maildata'+JSON.stringify(Maildata));                                 
        RemainingEmailLimit=Maildata['SingleEmail'].Remaining; 
        console.log('RemainingEmailLimit'+RemainingEmailLimit);
        if(RemainingEmailLimit == 0)
        {
                      const event = new ShowToastEvent({
                        "title": "Error",
                        "message": "Your org has reached the daily limit for sending emails. Please contact your System Administrator.",
                        "variant": "error",
                        "mode" : "sticky"
                    });
                    this.dispatchEvent(event);
                       this.isLoading=false;                                       
        }
        else
        {
        
            if(RemainingEmailLimit >= this.selectedrows.length)
            {
                for(let i=0;i<this.selectedrows.length;i++){
                    console.log('mail to=='+JSON.stringify(this.selectedrows[i]));
                if(this.selectedrows[i].navmnaI__Contact__c){
                conIds+=this.selectedrows[i].navmnaI__Contact__c+'@@'+this.selectedrows[i].navmnaI__Contact__r.AccountId+',';
                conRoles+=this.selectedrows[i].Id+',';
                }
            }
            console.log('conIds====='+conIds+'ConRoles====='+conRoles);
            sendMassMail({
                contactIDString: conIds,
                conrolId: conRoles,
                TempID: this.selectedTemplate[0].templateId,
                bCC_Me_On_One: this.bCCMeOnOne,
                use_My_Signature: this.useMySignature,
                Store_as_an_activity: this.storeAsAnActivity
            })
            .then(result => {
                this.isLoading=false;
                const event = new ShowToastEvent({
                    "title": "Emails sent successfully",
                    "message": "The emails have been scheduled in the queue. You will receive an email notification once all the emails have been sent.", // Modified by Mitul Surati W.R.To bug no=00030320 Dated 17-12-2021
                    "variant": "success"
                });
                this.dispatchEvent(event);

                this[NavigationMixin.Navigate]({
                    type: "standard__recordPage",
                    attributes: {
                        recordId: this.recordId,
                        actionName: "view"
                    }
                });

            })
            .catch(error => {
                console.log("inside error---->" + JSON.stringify(error));
                this.isLoading = false;
            });
            }
            else
            {                                           
                if(RemainingEmailLimit>0){     
                   const event = new ShowToastEvent({
                    "title": "Error",
                    "message": "This mass email cannot be sent today as your daily limit has only "+ RemainingEmailLimit +" emails remaining. If you are going to send today go back and select "+ RemainingEmailLimit +" or fewer recipients.",
                    "variant": "error",
                    "mode" : "sticky"
                });
                this.dispatchEvent(event);
                   this.isLoading=false; 
                    }
                    else{
                        const event = new ShowToastEvent({
                            "title": "Error",
                            "message": "Your org has reached the daily limit for sending emails. Please contact your System Administrator.",
                            "variant": "error",
                            "mode" : "sticky"
                        });
                        this.dispatchEvent(event);
                        this.isLoading=false;  
                    }
            }
        }  
    })
    .catch(error => {
        console.log("inside error---->" + JSON.stringify(error));
        this.isLoading = false;
    });*/
}
/*Purpose: changes the currentpage name on previous button click */
previousSetup() {
    this.currentPage = this.currentPage == 'Review Page' ? 'Email Template' : 'filter';
    /*if(this.currentPage=='Email Template'){
        this.template.querySelector('[data-id="revPage"]').style.display='none';
        this.template.querySelector('[data-id="tempPage"]').style.display='';
    }*/
        if(this.currentPage=='filter'){
        //this.template.querySelector('[data-id="tempPage"]').style.display='none';
        this.template.querySelector('[data-id="filterpg"]').style.display='';
        }
}

/*get the deal name on initial load*/
connectedCallback(){
    
    this.recordId = this.recordId || this.getUrlParamValue(window.location.href, 'c__recordId');
    /*
    getDealName({dealid : this.recordId})
    .then(result => {
        this.dealName=result;
    })
    .catch(error => {
        console.log("inside error---->" + JSON.stringify(error));
    });
    */
}

/*changes the ui of lightning card*/
renderedCallback() {
    //alert('Bye On load');
    //Commented style for card by Lakshya on 2021-12-22 to resolve 00030344
    // style for card
    /*const style = document.createElement('style');
    style.innerText = `c-mass_-email_-Target-l-w-c .slds-card {
        background-color: rgb(243, 242, 242);min-height: 2rem;} c-mass_-email_-Target-l-w-c .inviteCards .slds-card .slds-no-flex{background:white;}`;
    this.template.querySelector('lightning-card').appendChild(style);*/

    /*
    checkRemoteSiteSetting({
        rssName: this.rssName
    }).then(result => {
        if(result == 'Error'){
            const event = new ShowToastEvent({
                "title": "Error",
                "message": "Remote Site Setting is missing. Please contact your Navatar Administrator.",
                "variant": "error"
            });
            this.dispatchEvent(event);
            this[NavigationMixin.Navigate]({
                type: "standard__recordPage",
                attributes: {
                    recordId: this.recordId,
                    actionName: "view"
                }
            });
        } 
                  
    })
    .catch(error => {
    })*/
}

get headerIconName() {
    return this.isSectionVisible ? 'utility:chevronright' : 'utility:chevrondown';
}
@track filterdiv = false;
/*control visiblity of fitler*/
handleSectionToggle(event) {
    console.log(JSON.stringify(this.filterObj)+'this.filterObj');
    this.isSectionVisible = !this.isSectionVisible;
    this.filterdiv = false; 
    if(this.isSectionVisible){
        this.filterdiv = false; 
    }
    else{
        this.filterdiv = true;
    }
}

/*handle template select in template component*/
handletemplateselect(event) {
    this.selectedTemplate = event.detail;
    this.tempIds=this.selectedTemplate.map(val=>{return val.templateId});
}

/*handle contact select in table component*/
handlecontactselect(event){
    this.selectedrows = event.detail;
    if(this.selectedrows.length>0){
        this.emailPreviewRecipient=this.selectedrows[0].Id+'@@'+this.selectedrows[0].navmnaI__Contact__c;
    }
    }

/*Purpose : if user do not have access to any required Field then page should not be shown*/
get isValidUser() {
    return this.template.querySelectorAll("c-filter-component-l-w-c").filterList.length >= 1;
}

/*Purpose : function is responsible for handling the cancel button Operation */
handlenavigatetoCancel() {
    this[NavigationMixin.Navigate]({
        type: "standard__recordPage",
        attributes: {
            recordId: this.recordId,
            actionName: "view"
        }
    });
}

/*handle clear action: pull fitler value from filter component and pass to table*/
handleClearFilter() {
    let obj = this.template.querySelector("c-filter-component-l-w-c").handleClearFilter();
    this.filterObj=obj;
    this.template.querySelector("c-mass-email-target-table").handleFilterQuery(JSON.stringify(obj.filterData), obj.filterString);
}

/*handle wrench changes for table component*/
refreshtable(event){
    this.template.querySelector("c-mass-email-target-table").updateWrenchData();
}

/* this function will be applied whenever user has any filters/Advance filter logic to be applied
and the logic verification will also be handled within */
handleApplyFilter(){
    let obj = this.template.querySelector("c-filter-component-l-w-c").handleApplyFilter();
    this.filterObj=obj;
    console.log(JSON.stringify(this.filterObj)+'this.filterObj1');
    if(!obj.filterErrMsg){
        this.template.querySelector("c-mass-email-target-table").handleFilterQuery(JSON.stringify(obj.filterData), obj.filterString);
            //this.template.querySelector(".slds-accordion").activeSectionName = null;
            this.isSectionVisible=false;
            this.template.querySelector('[data-id="filterdiv"]').style.display='none';
    }else{
        this.isSectionVisible=true;
    }
        
}

/*set data for all three checkboxs on the review page*/
handleFormInputChange(event){
    if( event.target.name == 'BCC' ){
        this.bCCMeOnOne = event.target.checked;
    }
    else if( event.target.name == 'Signature' ){
        this.useMySignature = event.target.checked;
    }
    else if( event.target.name == 'StoreAct' ){
        this.storeAsAnActivity= event.target.checked;
    }
}

shadowShow(event) {        
    let myVar = this.template.querySelector(`[data-id="cls_btn"]`);
    myVar.focus();
}

}