import { api, LightningElement, track } from 'lwc';
import {createMessageContext, releaseMessageContext, APPLICATION_SCOPE, subscribe, unsubscribe} from 'lightning/messageService'; // Added by Hema
import clipId from "@salesforce/messageChannel/ClipIdChannel__c";
import clipIdmsg from "@salesforce/messageChannel/clipSaveChannel__c";

export default class EditClipPopup extends LightningElement {
    @track islistvisible = false;
    tempOptions = [];
    selectedItems = [];
    isPills = true;
    value = '';
    finalOption = [];
     
      @track showUsers = false;
    connectedCallback(){

      this.handleSubscribe(); // Added by Hema
        // console.log(this.template.querySelector(".heightonpop").offsetWidth,"hello20")
        this.tempOptions = this.options;
        this.finalOption =  [...this.tempOptions]
        if(this.recordId=='0038V00002VjXgJQAV')
        {
            this.subject='Add Meeting notes with Chin';
        }
        else{

        }
        
    }
    // Added by Hema
     handleSubscribe() { 
        if (this.subscription) {
            return;
        }
        this.context = createMessageContext();
        this.subscription = subscribe(this.context, clipId, (message) => {
            this.showUsers=true;
        this.commentStr =  '1. Does anyone have knowledge about the regulation that congress passed last year about privacy in the CX industry? <br />2. What are some conferences / events our team should attend? <br />3. Besides Peter Walter, are there any other experts we know in this sector? <br />4. Is there any application of AI technology (prediction capability of AI) in this sector?';

            this.handleClipEdit(message);
        }, {scope: APPLICATION_SCOPE});

        this.subscription = subscribe(this.context, clipIdmsg, (message) => {
            this.showUsers=true;
        this.commentStr =  '1. Does anyone have knowledge about the regulation that congress passed last year about privacy in the CX industry? <br />2. What are some conferences / events our team should attend? <br />3. Besides Peter Walter, are there any other experts we know in this sector? <br />4. Is there any application of AI technology (prediction capability of AI) in this sector?';

            this.handleSaveClip(message);
        }, {scope: APPLICATION_SCOPE});
    }
    handleSaveClip(event){}
     handleClipEdit(event){}
    // Added by Hema
    itemSelect(event){
        let iselectedItem = event.target.innerHTML;
        console.log(iselectedItem);
        if(this.selectedItems.includes(iselectedItem))
        {

            this.selectedItems = this.selectedItems.filter(item => item !== iselectedItem);
            this.tempOptions.forEach((item,i)=>{
                if(item.value == iselectedItem)
                {
                    this.tempOptions[i].isSelected = false;
                }
            })
            
        }
        else
        {
            this.selectedItems.push(iselectedItem)
            this.tempOptions.forEach((item,i)=>{
                if(item.value == iselectedItem)
                {
                    this.tempOptions[i].isSelected = true;
                }
            })
        }
        console.log("nik_",JSON.parse(JSON.stringify(this.tempOptions)))
        this.finalOption =  [...this.tempOptions]
        this.islistvisible = false
    }

    handleCancel(){
        this.template.querySelectorAll('lightning-input').forEach(element => {
            if(element.type === 'checkbox' || element.type === 'checkbox-button'){
                element.checked = false;
                }else{
                element.value = null;
                }      
            });
            
            this.template
        .querySelectorAll("lightning-input-rich-text")
        .forEach((input) => {
        input.setRangeText("", 0, input.value.length, "start");
        });
      }
    handleRemoveOnly(event){
        console.log("sss")
        console.log(JSON.parse(JSON.stringify(event)))
        let clickedItem = event.target.getAttribute("data-value")
        console.log(clickedItem)
        this.selectedItems = this.selectedItems.filter(item => item !== clickedItem);
            this.tempOptions.forEach((item,i)=>{
                if(item.value == clickedItem)
                {
                    this.tempOptions[i].isSelected = false;
                }
            })
            this.finalOption =  [...this.tempOptions]
    }
    isTag = false;
    handleTag() {
        this.isTag = !this.isTag;
    }
    statusValue = 'Completed';
    priorityValue = 'Normal';

    get options() {
        return [
            { label: 'Completed', value: 'Completed' },
        ];
    }
    @track options =  [
        {
            value: 'Polyzen',
            label: 'Polyzen',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'Disruptel',
            label: 'Disruptel',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'Talkdesk',
            label: 'Talkdesk',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'Senture',
            label: 'Senture',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'Spinitar',
            label: 'Spinitar',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'Houlihan Lokey',
            label: 'Houlihan Lokey',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'Piper Sandler',
            label: 'Piper Sandler',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'William Blair & Company',
            label: 'William Blair & Company',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'D. A. Davidson',
            label: 'D. A. Davidson',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'Deutche Bank',
            label: 'Deutche Bank',
            isSelected : false,
            iconName : "standard:account"
        },
        {
            value: 'Peter Walter',
            label: 'Peter Walter',
            isSelected : false,
            iconName : "standard:contact"
        },
        {
            value: 'Mark Fisher',
            label: 'Mark Fisher',
            isSelected : false,
            iconName : "standard:contact"
        },
        {
            value: 'David Kindred',
            label: 'David Kindred',
            isSelected : false,
            iconName : "standard:contact"
        },
        {
            value: 'Darryl Santos',
            label: 'Darryl Santos',
            isSelected : false,
            iconName : "standard:contact"
        },
        {
            value: 'Erin Gruber',
            label: 'Erin Gruber',
            isSelected : false,
            iconName : "standard:contact"
        },
        {
            value: 'Steven Malone',
            label: 'Steven Malone',
            isSelected : false,
            iconName : "standard:contact"
        },
        {
            value: 'Project Screens',
            label: 'Project Screens',
            isSelected : false,
            iconName : "custom:custom47"
        },
        {
            value: 'Project Morada',
            label: 'Project Morada',
            isSelected : false,
            iconName : "custom:custom47"
        },
        {
            value: 'Project Cue',
            label: 'Project Cue',
            isSelected : false,
            iconName : "custom:custom47"
        },
        {
            value: 'Project Pearl',
            label: 'Project Pearl',
            isSelected : false,
            iconName : "custom:custom47"
        },
        {
            value: 'Project Radial',
            label: 'Project Radial',
            isSelected : false,
            iconName : "custom:custom47"
        },
        {
            value: 'ESG – Energy',
            label: 'ESG – Energy',
            isSelected: false,
            iconName: "custom:custom20"
        },
        {
            value: 'Payroll & Benefits Deals - $25 to $100mn',
            label: 'Payroll & Benefits Deals - $25 to $100mn',
            isSelected: false,
            iconName: "custom:custom20"
        },
        {
            value: 'Senture - Early Look',
            label: 'Senture - Early Look',
            isSelected: false,
            iconName: "custom:custom20"
        },
        {
            value: 'Lauren Murphy',
            label: 'Lauren Murphy',
            isSelected : false,
            iconName : "standard:user"
        },
        {
            value: 'Christine Wilkinson',
            label: 'Christine Wilkinson',
            isSelected : false,
            iconName : "standard:user"
        },
        {
            value: 'Robert Lozano',
            label: 'Robert Lozano',
            isSelected : false,
            iconName : "standard:user"
        }
    ];
    handleKeyUp(event) {        
        this.value = event.target.value;
        let value = event.target.value;
        this.islistvisible = true;
        if (value.length > 1) {
            let arr = this.options.filter(e=> e.value.toLocaleLowerCase().match(value.toLocaleLowerCase()));
            console.log("search item",arr)
            this.finalOption = [...arr]
        }
        else
        {
            this.finalOption = [...this.options]
        }
    }

    handleChange(event){
        setTimeout(()=>{
            this.islistvisible = false;
           this.value ="";
        },200)
        console.log("listvisble@@@@@@@@@@@");
    }
    openClipPop(){
        
        this.dispatchEvent(new CustomEvent('opensaveclipmodal'))
        this.isModalOpen = true;
    }
    closeClippop(){
        this.isModalOpen = false;
    }
    renderedCallback(){
        const style = document.createElement('style');
        style.innerText = `.slds-rich-text-editor__toolbar.slds-shrink-none{
            display:none;
        }
        .slds-pill__remove{
            display: block;
            position: relative;
            top: -4px;
        }
       
      
        `;  
        console.log("hello161",window.location.search);
        let popurl;
        popurl = window.location.search;
        if(popurl == "?0.windowed=true"){
            style.innerText = `
            .heightonpop .slds-textarea{
                height: 200px !important;
            }
            @media (min-width: 64em){
                .heightonpop .slds-textarea{
                        height: 500px !important;
            }}`
        }
            // setTimeout(()=>{
            //     const emailpop = this.template.querySelector(".heightonpop").offsetWidth; 
            // console.log("@@@@@@@emailpopup",emailpop)
            // if(emailpop>289){
            //     emailpop.classList.add("mheight");
            //     console.log("@@@@@@@162",emailpop)
            // }
            // else{
            //     emailpop.classList.remove("mheight")
            //     console.log("@@@@@@@166",emailpop)
            // }
            // },1000)
            this.template.querySelector('.main-Container').appendChild(style);

          
      
    }
    
    }
    // @media (max-width: 60em){
    //     .heightonpop .slds-textarea{
    //         height: 200px !important;
    //     }
    // }
    // @media (min-width: 64em){
    //     .heightonpop .slds-textarea{
    //         height: 500px !important;
    //     }
    // }