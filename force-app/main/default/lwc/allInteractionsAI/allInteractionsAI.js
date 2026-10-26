import { LightningElement,track,wire,api } from 'lwc';
import { CurrentPageReference } from 'lightning/navigation';

export default class AllInteractionsAI extends LightningElement {
    urlId;
    recId;  //Added by LK on 2024-02-27 for M&A Urgent Demo Task
    renderModal4 = true;//Added by LK on 2024-02-27 for M&A Urgent Demo Task
    popoverFilterCheckbox = false;
    @track suggestedTagpop = false;
    @api propertyValue //added by tushant for modal pop-up click to yes button then show modal addNoteMeetingCallEmailpop 29-12-2022
    @wire(CurrentPageReference)
    getStateParameters(currentPageReference) {
       if (currentPageReference) {
          console.log(JSON.stringify(currentPageReference));
          this.urlId = currentPageReference.attributes.attributes?.isModalOpen;
          console.log(this.urlId ,"urlcheck");
          this.suggestedTagpop = this.urlId;
        //   if(this.suggestedTagpop ==undefined || this.suggestedTagpop == false) {
        //     alert('here')
        //     this.openSuggestedTagComponent();

        //   }
            //Added by LK on 2024-02-27 for M&A Urgent Demo Task
            if(currentPageReference.state.hasOwnProperty('c__recordId')){
                this.recId = currentPageReference.state.c__recordId;
            }
        }
    }

    // openSuggestedTagComponent() {
    //     alert('open tage')
    //     const objChild = this.template.querySelector('c-suggested-Tag-Notification');
    //     objChild.openModal();
    // }

    get checkBoxOptions() {
        return [
            { label: 'Meetings', value: 'option2' },
            { label: 'Calls', value: 'option3' },
            { label: 'Email', value: 'option1' },
            { label: 'Tasks', value: 'option4' },
        ];
    }
  
    data = [
        { dynamicIcon: 'utility:email', Details: 'I saw the announcement of your appointment as CEO of Acoustic — congratulations on taking the helm at such a critical time in customer engagement technology.\n\nAt Cirrus Capital, we back SaaS businesses that are helping enterprise clients modernize their marketing and data strategies. Acoustic’s platform caught our attention for its scale, depth of integration, and customer-first roadmap.\n\nAt Cirrus Capital, we back SaaS businesses that are helping enterprise clients modernize their marketing and data strategies. Acoustic’s platform caught our attention for its scale, depth of integration, and customer-first roadmap.I’d welcome the opportunity to introduce our firm and hear how you’re thinking about growth in 2025. Would you be open to a short call?\n\nBest regards,\nCandince Park\nCirrus Capital', date: '03/31/2025', nameName: 'Email – Cirrus Capital → Acoustic', subject: 'www.google.com', Participants: 'Mark Cattini', Tags: ' Acoustic', peopleuser: 'click here to view all people' },
        { dynamicIcon: 'utility:attach', Details: 'Sent LinkedIn connection request to Brian Wint. Message:“Hi Mark – congratulations on stepping in as CEO at Acoustic. I’m with Cirrus Capital, where we focus on backing growth-stage SaaS companies. Would love to connect and stay in touch as you continue to scale the platform.”', date: '03/28/2025', nameName: 'LinkedIn Message Sent – Cirrus Capital → Acoustic', subject: 'www.google.com', Participants: 'Mark Cattini', Tags: ' Brian Wint', peopleuser: 'click here to view all people' },
        { dynamicIcon: 'utility:call', Details: '', date: '03/28/2025', nameName: 'Call Attempt – Cirrus Capital → Acoustic', subject: 'www.google.com', Participants: 'Brian Wint', Tags: ' Brian Wint', peopleuser: 'click here to view all people' },
       
    ];
    columns = [
        { label: 'Type', initialWidth: 50, hideDefaultActions: true, type: 'text', sortable: false, cellAttributes: { iconName: { fieldName: 'dynamicIcon' } } },
    
        { label: 'Date', fieldName: 'date', type: 'button', initialWidth: 110, sortable: false, hideDefaultActions: true ,class: { fieldName: 'slds-border_left'}, typeAttributes: {label: { fieldName: 'date', },  variant: 'base', tooltip: { fieldName: 'date' }, title: { fieldName: 'date' }},cellAttributes:{class:'text-decor-date text-truncate'}},
    
        { label: 'Subject', fieldName: 'name',  type: 'button',  hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'nameName', }, variant: 'base', name: 'callname', tooltip: { fieldName: 'nameName' , }},cellAttributes:{ class: 'text-decor-subject text-truncate text-decor'}},
    
        { label: 'Details', fieldName: 'Details', type: 'text', initialWidth: 450, wrapText: true, hideDefaultActions: true, sortable: false, typeAttributes: {label: { fieldName: 'Details', },  variant: 'base', tooltip: { fieldName: 'Details' }, title: { fieldName: 'Details' }},cellAttributes:{ class: 'text-decor-details text-truncate'}},
    
        { label: 'Participants', fieldName: 'Participants', type: 'button',hideDefaultActions: true, variant: 'base',typeAttributes: {label: {fieldName: 'Participants', }, variant: 'base',name:'participanttag', target: '_blank', tooltip: {fieldName: 'Participants'}}, cellAttributes:{ class: 'text-decor-participants text-truncate text-decor'} },
        
        { label: 'Tags', fieldName: 'Tags',hideDefaultActions: true, type: 'button',variant: 'base',typeAttributes: {label: {fieldName: 'Tags', }, variant: 'base',name:'participanttag',  target: '_blank', tooltip: {fieldName: 'Tags'}}, cellAttributes:{ class: 'text-decor-tags text-truncate text-decor'} },
    ];

    isClickOutside() {
        var modal = document.getElementById('id01');

        // When the user clicks anywhere outside of the modal, close it
        window.onclick = function (event) {
            if (event.target == modal) {
                modal.style.display = "none";
            }
        }
    }

    /*Today*/
    popoverHandleClick() {
        setTimeout(() => {
            this.popoverFilterCheckbox = true;
        } );
    }

    closepopoverHandleClick() {
        this.popoverFilterCheckbox = false;
        
    }
    oncloseFilterOutside(event){
        console.log('Close 1111111-------');
        this.popoverFilterCheckbox = false;
    }
    onSuggestedClick(){
        this.suggestedTagpop = true;
        const objChild = this.template.querySelector('c-suggested-Tag-Notification');
        objChild.openModal();
    }
    handleRowActions(event) {
        //alert(JSON.stringify(event.detail.action ) +  event.detail.action.name);
        if (event.detail.action.name === 'callname') {
            const objChild = this.template.querySelector('c-all-interaction-View-Pop');
            objChild.displayCaraosal = true;//Added by LK on 2024-02-28 for M&A Urgent Demo Task
            objChild.openModal();
        }
        // else if (event.detail.action.name === 'references') {
        //     const objChild = this.template.querySelector('c-references-List');
        //     objChild.openModal();
        // }
        else if(event.detail.action.name === 'participanttag') {
            const objChild = this.template.querySelector('c-all-Interaction-Pop');
            objChild.openModal();
        }

    }
    connectedCallback(){
        console.log("propertyValue=========>",this.propertyValue);
        let parentThis = this;
        this.template.addEventListener('click',function(e){              
                console.log(parentThis.popoverFilterCheckbox)
                if(!e.target.closest(".myfilter") && parentThis.popoverFilterCheckbox ){
                    parentThis.closepopoverHandleClick()
                    console.log('check2')    
                }          
            });   
            console.log(this.urlId, "@urlid");
            if(this.urlId){
                setTimeout(() => {
                    const objChild = this.template.querySelector('c-all-interaction-View-Pop');
                    objChild.openModal();
                },500);
            }
            //added by tushant for modal pop-up click to yes button then show modal addNoteMeetingCallEmailpop 29-12-2022
            if(this.propertyValue == '500'){
                setTimeout(() => {
                    const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop2');
                    objChild.openModal();
                },100);
            }
             //added by tushant for modal pop-up click to yes button then show modal addNoteMeetingCallEmailpop 29-12-2022
           
    }

    /*popups overlapping sol*/
    handleNoteClick() {
        this.isModalOpen = false;
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop');
        objChild.openModal(this.recordId);
    }
    renderedCallback() {
        //Added by LK on 2024-02-27 for M&A Urgent Demo Task
        if(this.recId != null && this.renderModal4){
            const objChild = this.template.querySelector('c-all-interaction-view-pop-l-k');
            if(objChild != null){
                objChild.recordId = this.recId;
                objChild.displayCaraosal = false;
                objChild.openModal4();
                this.renderModal4 = false;
            }
        }
        console.log(this.isRendered);

        let lineClamp = document.createElement('style');
        let SubjectlineClamp = document.createElement('style');
        let butnText = document.createElement('style');  

        butnText.innerText = `/*.text-truncate button.slds-button {
            white-space: nowrap;
            text-overflow: ellipsis;
            max-width: 100%;
            display: block;
            overflow: hidden;
        }*/

        
        .text-inherit-color button.slds-button{
            color: inherit !important;
            border: none;
        }
        
        .text-decor-subject, .text-decor-participants button.slds-button, .text-decor-tags button.slds-button  {
            color: #0176d3 !important
            border: none;
        }
        
        .text-decor:hover,
        .text-decor:focus {
            text-decoration: underline !important;
            color: #4772ae !important;
        }
        
        .text-decor-details button.slds-button,
        .text-decor-date button.slds-button {
            color: #181818 !important;
            border: none;
            cursor: text;
        }
        /*.all_interaction .slds-button {
            text-align: left;
            line-height: 18px;
            white-space: nowrap;
            text-overflow: ellipsis;
            max-width: 100%;
            display: block;
            overflow: hidden;
        }*/
        .flexipageHeader {
            display: none !important;
        }
        .all_interaction .slds-table_bordered tbody td, .slds-table_bordered tbody th, .slds-table--bordered tbody td, .slds-table--bordered tbody th{
            height: 41px !important;
        }
        .detail-text button.slds-button{
            cursor:text;
        }
        .all_interaction .slds-has-focus.slds-is-resizable .slds-th__action,
        .all_interaction .slds-has-focus.slds-is-resizable .slds-th__action:focus,
        .all_interaction .slds-has-focus.slds-is-resizable .slds-th__action:hover,
        .all_interaction .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover,
        .all_interaction .slds-is-resizable .slds-th__action:focus,
        .all_interaction .slds-is-resizable .slds-th__action:focus:hover,
        .all_interaction .slds-table th:focus,
        .all_interaction .slds-table th.slds-has-focus,
        .all_interaction .slds-table [role="gridcell"]:focus,
        .all_interaction .slds-table [role="gridcell"].slds-has-focus,
        .all_interaction .slds-table:not(.slds-no-row-hover) tbody tr:hover > th,
        .all_interaction .slds-table:not(.slds-no-row-hover) tbody tr:hover > td,
        .all_interaction .slds-button:focus, .slds-th__action:focus, .slds-th__action:hover,
        .all_interaction .slds-table tr:hover{
            box-shadow: none !important;
            background: none;
        }
        } 
        .all_interaction .slds-th__action:focus, .slds-th__action:hover{
            background: #f3f3f3 !important; 
        }
        .all_interaction .slds-button:active{
            border:none;
        }`;
            
        this.template.querySelector('lightning-datatable').appendChild(butnText);
        this.template.querySelector('lightning-datatable').appendChild(lineClamp);         
        this.template.querySelector('lightning-datatable').appendChild(SubjectlineClamp);
        
        

    }
}