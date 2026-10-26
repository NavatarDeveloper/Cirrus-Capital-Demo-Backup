import { api, LightningElement, track } from 'lwc';
export default class ViewAllPopupScreen extends LightningElement {

    @api recordId;
    @api interaction=false;
    @api timeRef=false; 
    @api tier=false; 
    @api timeRefname='';
    @api propertyValue='';
    @track data = [];

    headerText='All Tasks With Senture';
    popoverFilterCheckbox = false;
    get checkBoxOptions() {
        return [
            { label: 'Email', value: 'option1' },
            { label: 'Meetings', value: 'option2' },
            { label: 'Calls', value: 'option3' },
        ];
    }
  
    data = [
        {dynamicIcon: 'utility:task', date: '10/03/23', nameName: 'Review Attorney Feedback', details: '',  participants:'Christine Wilkinson',tags: 'Project Screens, Senture'},
        {dynamicIcon: 'utility:task', date: '10/01/23', nameName: 'Finalize Financial Model', details: '',  participants:'Robert Lozano',tags: 'Project Screens, Senture'}
        

     ];
       columns = [ 
        { label: 'Type', type: 'text',initialWidth: 50, cellAttributes: { alignment: 'center' ,iconName: {fieldName: 'dynamicIcon'}}, hideDefaultActions: true,  }, 
    
        { label: 'Date', fieldName: 'date', type: 'text', initialWidth: 110, sortable: false,hideDefaultActions: true,class: { fieldName: 'slds-border_left' }},
    
        { label: 'Subject', fieldName: 'name',  type: 'button',  hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'nameName', }, variant: 'base', name: 'callname', tooltip: { fieldName: 'nameName' } } },
    
        { label: 'Participants', fieldName: 'participants', type: 'button',hideDefaultActions: false, variant: 'base',typeAttributes: {label: {fieldName: 'participants', }, variant: 'base',name:'participanttag', target: '_blank', tooltip: {fieldName: 'participants'}}},
        
        { label: 'Tags', fieldName: 'tags',hideDefaultActions: false, type: 'button',variant: 'base',typeAttributes: {label: {fieldName: 'tags', }, variant: 'base',name:'participanttag',  target: '_blank', tooltip: {fieldName: 'tags'}}},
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

    handleRowActions(event) {
        //alert(JSON.stringify(event.detail.action ) +  event.detail.action.name);
        if (event.detail.action.name === 'callname') {
            const objChild = this.template.querySelector('c-all-Interaction-View-Pop');
            objChild.openModal(this.recordId);
        }
        else if (event.detail.action.name === 'references') {
            const objChild = this.template.querySelector('c-references-List');
            objChild.openModal();
        }
        else if(event.detail.action.name === 'participanttag') {
            const objChild = this.template.querySelector('c-all-Interaction-Pop');
            objChild.openModal();
        }

    }

    handleCheck(event){
        let i;
        let checkboxes = this.template.querySelectorAll('[data-id="checkbox"]')
        for(i=0; i<checkboxes.length; i++) {
            checkboxes[i].checked = event.target.checked;
        }
       
    }
    connectedCallback(){
        let parentThis = this;
        this.template.addEventListener('click',function(e){              
                console.log(parentThis.popoverFilterCheckbox)
                if(!e.target.closest(".myfilter") && parentThis.popoverFilterCheckbox ){
                    parentThis.closepopoverHandleClick()
                    console.log('check2')    
                }          
            }); 
    }

    /*popups overlapping sol*/
    handleNoteClick() {
        this.isModalOpen = false;
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop');
        objChild.openModal(this.recordId);
    }

    renderedCallback() {
        console.log(this.isRendered);
        const style = document.createElement('style');
        style.innerText = `{
            .tab-ht .slds-table td:last-child{
                color: #585858; 
                height:41px;
        }`;
        let lineClamp = document.createElement('style');
        let SubjectlineClamp = document.createElement('style');
        
        let butnText = document.createElement('style');     
        butnText.innerText = `.viewallScreen .slds-button {
               text-align: left;
               line-height: 18px;
               white-space: nowrap;
               text-overflow: ellipsis;
               max-width: 100%;
               display: block;
               overflow: hidden;
        }
        .viewallScreen .slds-table_bordered tbody td, .slds-table_bordered tbody th, .slds-table--bordered tbody td, .slds-table--bordered tbody th{
               height: 41px !important;
        }
        .text-black button.slds-button{
               color: inherit !important;
               white-space: nowrap;
               text-overflow: ellipsis;
               max-width: 100%;
               display: block;
               overflow: hidden;
               border: none;
        }
        .text_decor:hover{
            text-decoration : underline;
            color:#355d96;
        }
        .detail-text button.slds-button{
            cursor:text;
        }
        .viewallScreen .slds-has-focus.slds-is-resizable .slds-th__action,
        .viewallScreen .slds-has-focus.slds-is-resizable .slds-th__action:focus,
        .viewallScreen .slds-has-focus.slds-is-resizable .slds-th__action:hover,
        .viewallScreen .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover,
        .viewallScreen .slds-is-resizable .slds-th__action:focus,
        .viewallScreen .slds-is-resizable .slds-th__action:focus:hover,
        .viewallScreen .slds-table th:focus,
        .viewallScreen .slds-table th.slds-has-focus,
        .viewallScreen .slds-table [role="gridcell"]:focus,
        .viewallScreen .slds-table [role="gridcell"].slds-has-focus,
        .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover > th,
        .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover > td,
        .viewallScreen .slds-button:focus, .slds-th__action:focus, .slds-th__action:hover,
        .viewallScreen .slds-table tr:hover{
              box-shadow: none !important;
        } 
        .viewallScreen .slds-th__action:focus, .slds-th__action:hover{
                background: #f3f3f3 !important; 
        }
        .viewallScreen .slds-table:not(.slds-no-row-hover) tbody tr:hover>td,
        .viewallScreen .slds-table_header-fixed tbody tr td, .viewallScreen .slds-table_header-fixed tbody tr th, .viewallScreen .slds-table--header-fixed tbody tr td, .viewallScreen .slds-table--header-fixed tbody tr th{
            background: none !important;
        }
        .viewallScreen tr.slds-hint-parent, .viewallScreen tr.slds-hint-parent:hover{
            background: #fff !important; 
        }
        .viewallScreen .slds-table tbody tr.slds-is-selected>td, .slds-table tbody tr.slds-is-selected>th{
            box-shadow: none !important;   
        }
        .viewallScreen td.slds-text-body_regular:hover, .viewallScreen td.slds-text-body_regular:focus, .viewallScreen .slds-table tbody tr.slds-is-selected>td:hover, .slds-table tbody tr.slds-is-selected>th:hover{
            box-shadow: none !important;
        }
        .viewallScreen .slds-table th:focus, .viewallScreen .slds-table th.slds-has-focus, .viewallScreen .slds-table [role=gridcell]:focus, .viewallScreen .slds-table [role=gridcell].slds-has-focus, .viewallScreen .slds-has-focus .slds-th__action{
            box-shadow:none !important;
            background-color:#f3f3f3;
        }
        .viewallScreen span.slds-th__action, .viewallScreen span.slds-th__action:hover,.viewallScreen span.slds-th__action:focus ,.viewallScreen slds-th__action:focus, .viewallScreen .slds-th__action:hover{
            background-color:#f3f3f3;
        }
        .viewallScreen .slds-button:active{
            border:none;
        }
        `;
            this.template.querySelector('lightning-datatable').appendChild(butnText);
            this.template.querySelector('lightning-datatable').appendChild(lineClamp);
            this.template.querySelector('lightning-datatable').appendChild(SubjectlineClamp);
            this.template.querySelector('.main-Container-alltheme')?.appendChild(style);
    }

    
}