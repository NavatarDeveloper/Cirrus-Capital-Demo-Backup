import { api, LightningElement, track } from 'lwc';
import * as CITADEL from 'c/jpmcCitadelData';
import * as EXODUS from 'c/cirrusExodusPointData';
// const columns = [
//     { label: 'Type', fieldName: '', initialWidth:30, hideDefaultActions: true, type: 'text', sortable: false, cellAttributes: { class: 'slds-text-link slds-text-body_regular', iconName: { fieldName: 'dynamicIcon' } } },
//     {label: 'Date', fieldName: 'date', type: 'text',hideDefaultActions: true, initialWidth: 130,sortable: false,},
//     { label: 'Subject', fieldName: 'subject', type: 'button',  initialWidth: 130, hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'subjectName', },  variant: 'base',name:'call', tooltip: {fieldName: 'subjectName'}}},
//    { label: 'Details', fieldName: 'Details',wrapText: true,hideDefaultActions: true,sortable: false,cellAttributes: {class: 'slds-text-body_regular slds-is-sorted_asc'}},
//    { label: 'People', fieldName: 'user1',type: 'button', wrapText: true,hideDefaultActions: true, sortable: false, typeAttributes: {label: {fieldName: 'user1'},tooltip: {fieldName: 'peopleuser'},variant: 'base',name:'people'}},
//     { label: '', fieldName: 'user2',initialWidth:135, type: 'button',sortable: false, typeAttributes:   {label: {fieldName: 'user1'},}},
//    {label: 'References', fieldName: 'user11',hideDefaultActions: true, type: 'button', wrapText: true, sortable: false, typeAttributes: {label: {fieldName: 'user11'},tooltip: {fieldName: 'peopleuser'},variant: 'base',name:'references'}},
// ];

const columns = [
    { 
        label: 'Category', 
        wrapText: true,hideDefaultActions: true,
        initialWidth:150, 
        type: 'button', 
        sortable: false, 
        fieldName: 'category',
        cellAttributes: { class: 'category-col text-black'},
        typeAttributes: { label: { fieldName: 'category' },variant: 'base',tooltip: { fieldName: 'category' }, title: { fieldName: 'category' }}
    },
    { 
        label: 'Date', 
        fieldName: 'date', 
        type: 'text', 
        initialWidth: 110, 
        sortable: false, 
        wrapText: true,hideDefaultActions: true, 
        cellAttributes: { class: 'Date-col'}
    },    
    { 
        label: 'Subject', 
        fieldName: 'subject', 
        type: 'url', 
        initialWidth: 450, 
        wrapText: true,hideDefaultActions: true,
        sortable: false, 
        typeAttributes: { 
            label: { 
                fieldName: 'subjectName', 
            }, 
            variant: 'base', 
            name: 'call', 
            tooltip: { 
                fieldName: 'subjectName' 
            } 
        },
        cellAttributes: { class: 'subject-col'} 
    },
    { 
        label: 'To', 
        fieldName: 'To', 
        type: 'url', 
        wrapText: true,hideDefaultActions: true,
        sortable: false, 
        typeAttributes: { 
            label: { fieldName: 'to', }, 
            variant: 'base',
             name: 'call', 
             tooltip: { fieldName: 'to' } 
            },
        cellAttributes: { class: {fieldName : 'to'}} 
        },
    { 
        label: 'CC', 
        fieldName: 'CC', 
        type: 'url',  
        wrapText: true,hideDefaultActions: true,
        sortable: false,
        typeAttributes: { 
            label: { fieldName: 'ccc', }, 
            variant: 'base', 
            name: 'call', 
            tooltip: { fieldName: 'ccc' } 
        },
        cellAttributes: { class: 'to-cc'} 
        }  
];

export default class ViewAll extends LightningElement {
    @api recordId;
    popoverFilterCheckbox = false;
    columns = columns;
    @api timeRefname='';

    data = [
        
        {category: 'Inbound Email',Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...',date: '12/11/2021',subjectName: 'Meeting with Chin Pandya to discuss Bill Gosling Outsourcing and Dave Rae and  Mark Fisher & Jennifer Muller', subject: 'www.google.com', ccc: 'Tom Battersby',to: 'Project Rosario',To: 'www.google.com',CC: 'www.google.com'},
    
        {category: 'Outbound Email',Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...',date: '12/11/2021',subjectName: 'Wilson Vaccaro', subject: 'www.google.com', ccc: 'Tom Battersby',to: 'Project Rosario',To: 'www.google.com',CC: 'www.google.com'},
    
        {category: 'Indirect Email',Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...',date: '12/11/2021',subjectName: 'Wilson Vaccaro', subject: 'www.google.com',ccc: 'Tom Battersby',to: 'Project Rosario',To: 'www.google.com',CC: 'www.google.com'},
    
        {category: 'Inbound Email',Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...',date: '12/11/2021',subjectName: 'Meeting with Chin Pandya to discuss Bill Gosling Outsourcing and Dave Rae and  Mark Fisher & Jennifer Muller', subject: 'www.google.com', ccc: 'Tom Battersby',to: 'Project Rosario',To: 'www.google.com',CC: 'www.google.com'},
    
        {category: 'Outbound Email',Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...',date: '12/11/2021',subjectName: 'Wilson Vaccaro', subject: 'www.google.com', ccc: 'Tom Battersby',to: 'Project Rosario',To: 'www.google.com',CC: 'www.google.com'},
    
        {category: 'Indirect Email',Details: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit duis elementum felis ullamcorper aliquam sit ametelementum...',date: '12/11/2021',subjectName: 'Wilson Vaccaro', subject: 'www.google.com',ccc: 'Tom Battersby',to: 'Project Rosario',To: 'www.google.com',CC: 'www.google.com'},           
    ];

    value = ['option1'];

    get checkBoxOptions() {
        return [
            { label: 'Email', value: 'option1' },
            { label: 'Meetings', value: 'option2' },
            { label: 'Calls', value: 'option3' },
        ];
    }
    handleChange(e) {
        this.value = e.detail.value;
    }

   @track isModalOpen = false;
   headerText='Emails With Madelyn Passaquindici';
   @api
    openModal(text) {
        this.popoverFilterCheckbox = false;
        // to open modal set isModalOpen tarck value as true
        this.headerText=text;
        this.isModalOpen = true;
        // setTimeout(() => {
        //     let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "hidden";
        //     console.log(bodyClose,'bodyClose');
        // }, 100);
    }
    closeModal() {
        // to close modal set isModalOpen tarck value as false
        this.isModalOpen = false;
        // let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "auto";
        //     console.log(bodyClose,'bodyClose');
    }
    
      /*Today*/
      popoverFilterCheckbox = false;
    
      popoverHandleClick(){
        setTimeout(() => {
            this.popoverFilterCheckbox = true;
        } );
      }
  
      closepopoverHandleClick(){
          this.popoverFilterCheckbox = false;
      }

      oncloseFilterOutside(event){
        console.log('Close 1111111-------');
        this.popoverFilterCheckbox = false;
    }

      handleRowActions(event) {
        //alert(JSON.stringify(event.detail.action ) +  event.detail.action.name);
       if(event.detail.action.name==='emailsubject') {
            const saved = event.detail.row.saved;
            if (saved) {
                this.template.querySelector('c-all-Interaction-View-Pop-C-L-P').openModal(this.recordId, {subject: saved, subjects: [saved]});
            }
        }
       else if(event.detail.action.name==='people') {
            const objChild = this.template.querySelector('c-people-List');
            objChild.openModal();
        }
        else if(event.detail.action.name==='references') {
            const objChild = this.template.querySelector('c-references-List');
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
    renderedCallback(){
        console.log(this.isRendered);

        let lineClamp = document.createElement('style');
        let SubjectlineClamp = document.createElement('style');
        let butnText = document.createElement('style');
        butnText.innerText = `.viewall .slds-button {
               text-align: left;
               line-height: 18px;
            }
            .viewall_email .slds-table_bordered tbody td,.viewall_email .slds-table_bordered tbody th, .viewall_email .slds-table--bordered tbody td,.viewall_email .slds-table--bordered tbody th{
                height: 41px !important;
                background: #fff !important;
            }
            .text-black .slds-button:active{
                border: none !important;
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
            .category-col button.slds-button{
                cursor:text;
            }

            .viewall_email .slds-has-focus.slds-is-resizable .slds-th__action,
            .viewall_email .slds-has-focus.slds-is-resizable .slds-th__action:focus,
            .viewall_email .slds-has-focus.slds-is-resizable .slds-th__action:hover,
            .viewall_email .slds-has-focus.slds-is-resizable .slds-th__action:focus:hover,
            .viewall_email .slds-is-resizable .slds-th__action:focus,
            .viewall_email .slds-is-resizable .slds-th__action:focus:hover,
            .viewall_email .slds-table th:focus,
            .viewall_email .slds-table th.slds-has-focus,
            .viewall_email .slds-table [role="gridcell"]:focus,
            .viewall_email .slds-table [role="gridcell"].slds-has-focus,
            .viewall_email .slds-table:not(.slds-no-row-hover) tbody tr:hover > th,
            .viewall_email .slds-table:not(.slds-no-row-hover) tbody tr:hover > td {
                box-shadow: none !important;
            } 
            .viewall_email .slds-th__action:focus,.viewall_email .slds-th__action:hover,
            .viewall_email .slds-table tr:hover{
                 box-shadow: none !important;
            } 
            .viewall_email .slds-th__action{
                background: #f3f3f3 !important;
            }
            .viewall_email .slds-table:not(.slds-no-row-hover) tbody tr:hover>th{
                background: none !important;
            }
            .viewall_email .slds-table:not(.slds-no-row-hover) tbody tr:hover>td{
                background: none !important;
            }
            .slds-button:focus{
                box-shadow: none;
            }
            .contactnewDataTable .slds-button:active {
                border: none;
            }
    
                .viewall .slds-button:active{
                    border:none;
                }`;
        try {
            this.template.querySelector('lightning-datatable').appendChild(butnText);
            this.template.querySelector('lightning-datatable').appendChild(lineClamp);
            this.template.querySelector('lightning-datatable').appendChild(SubjectlineClamp);
        }
        catch (err) {
            console.log("sss", err)
        }
    }
    connectedCallback(){

        if(this.recordId=='0018c00002KHLpBAAX')
        {
            this.headerText='Emails With Lawrence Deangelo';
            this.data = [
        
                {category: 'Inbound Email',Details: '',date: '11/03/2022',subjectName: 'Investment opportunity in CX AI space', subject: 'www.google.com', ccc: '',to: 'Robert Lozeno',To: 'www.google.com',CC: ''},
            
                {category: 'Outbound Email',Details: '',date: '09/25/2022',subjectName: 'RE: Cirrus Capital – Checking In', subject: 'www.google.com', ccc: 'Christine Wilkinson',to: 'Lawrence Deangelo',To: 'www.google.com',CC: 'www.google.com'},
            
                {category: 'Inbound Email',Details: '',date: '09/22/2022',subjectName: 'Cirrus Capital – Checking In', subject: 'www.google.com',ccc: 'Christine Wilkinson',to: 'Robert Lozano',To: 'www.google.com',CC: 'www.google.com'},
            
                {category: 'Outbound Email',Details: '',date: '05/22/2022',subjectName: 'RE: Investment opportunity Healthcare AI', subject: 'www.google.com', ccc: '',to: 'Lawrence Deangelo',To: 'www.google.com',CC: ''},
            
                {category: 'Inbound Email',Details: '',date: '04/29/2022',subjectName: 'Investment opportunity Healthcare AI', subject: 'www.google.com', ccc: '',to: 'Robert Lozano',To: 'www.google.com',CC: ''},
            
            ];

        }
        else if(this.recordId=='001Ka00004WHPrTIAX')
        {
            this.headerText='Emails With Lawrence Deangelo';
            this.data = [
        
                {category: 'Inbound Email',Details: '',date: '11/03/2022',subjectName: 'Investment opportunity in CX AI space', subject: 'www.google.com', ccc: '',to: 'Robert Lozeno',To: 'www.google.com',CC: ''},
            
                {category: 'Outbound Email',Details: '',date: '09/25/2022',subjectName: 'RE: Cirrus Capital – Checking In', subject: 'www.google.com', ccc: 'Christine Wilkinson',to: 'Lawrence Deangelo',To: 'www.google.com',CC: 'www.google.com'},
            
                {category: 'Inbound Email',Details: '',date: '09/22/2022',subjectName: 'Cirrus Capital – Checking In', subject: 'www.google.com',ccc: 'Christine Wilkinson',to: 'Robert Lozano',To: 'www.google.com',CC: 'www.google.com'},
            
                {category: 'Outbound Email',Details: '',date: '05/22/2022',subjectName: 'RE: Investment opportunity Healthcare AI', subject: 'www.google.com', ccc: '',to: 'Lawrence Deangelo',To: 'www.google.com',CC: ''},
            
                {category: 'Inbound Email',Details: '',date: '04/29/2022',subjectName: 'Investment opportunity Healthcare AI', subject: 'www.google.com', ccc: '',to: 'Robert Lozano',To: 'www.google.com',CC: ''},
            
            ];

        }

        else if(this.recordId=='0018c00002TNXjcAAH'){
            this.headerText='Emails with Brian Wint';
            this.data = [
        
                {category: 'Inbound Email',Details: '',date: '11/03/2022',subjectName: 'Re: Trends in the CX AI space', subject: 'www.google.com', ccc: 'Michael Nessler',to: 'Robert Lozeno',To: 'www.google.com',CC: 'www.google.com'},
            
                {category: 'Outbound Email',Details: '',date: '09/25/2022',subjectName: 'Trends in the CX AI space', subject: 'www.google.com', ccc: '',to: 'Brian Wint',To: 'www.google.com',CC: ''},
            
                {category: 'Inbound Email',Details: '',date: '02/28/2020',subjectName: 'Re: Congratulations on the new round of funding', subject: 'www.google.com',ccc: '',to: 'Robert Lozano',To: 'www.google.com',CC: ''},
            
                {category: 'Outbound Email',Details: '',date: '02/20/2020',subjectName: 'Congratulations on the new round of funding', subject: 'www.google.com', ccc: '',to: 'Brian Wint',To: 'www.google.com',CC: ''},
            
            
            ];
        }
        else if(this.recordId=="0018c00002q9yZTAAY"){
            if(this.timeRefname=='Christopher Ailman'){
                this.headerText='Emails with Christopher Ailman';
                this.data = [
                    {category: 'Inbound Email',Details: '',date: '10/03/2022',subjectName: 'Re: Re: Re: Investment opportunities in renewables', subject: 'www.google.com', ccc: '',to: 'Robert Lozano',To: 'www.google.com',ccc: 'Christine Wilkinson' ,CC: 'www.google.com'},
                    {category: 'Outbound Email',Details: '',date: '09/25/2022',subjectName: 'Re: Re: Investment opportunities in renewables', subject: 'www.google.com', ccc: '',to: 'Christopher Ailman',To: 'www.google.com',ccc: 'Christine Wilkinson' ,CC: 'www.google.com'},
                    {category: 'Inbound Email',Details: '',date: '09/22/2022',subjectName: 'Re: Investment opportunities in renewables', subject: 'www.google.com', ccc: '',to: 'Robert Lozano',To: 'www.google.com',ccc: '' ,CC: ''},
                    {category: 'Outbound Email',Details: '',date: '09/20/2022',subjectName: 'Investment opportunities in renewables', subject: 'www.google.com', ccc: '',to: 'Christopher Ailman',To: 'www.google.com',ccc: '' ,CC: ''},
                    {category: 'Outbound Email',Details: '',date: '10/29/2021',subjectName: 'Investment opportunity Healthcare sectors', subject: 'www.google.com', ccc: '',to: 'Christopher Ailman',To: 'www.google.com',ccc: '' ,CC: ''},
                ]
            }
            // }else{
            //     this.headerText='';
            //     this.data=[];
            // }
        }
        else if(this.recordId==EXODUS.EXODUS_ID){
            // ExodusPoint (CD-230): no emails
            this.headerText='Emails With '+this.timeRefname;
            this.data=[];
        }
        else if(this.recordId==CITADEL.CITADEL_ID && CITADEL.contactEmailRows(this.timeRefname)){
            // JPMC v1q: Emails With <contact>; saved emails open the Navatar interaction from the subject
            this.headerText='Emails With '+this.timeRefname;
            this.data=CITADEL.contactEmailRows(this.timeRefname);
            this.columns=this.columns.map(c => c.label === 'Subject'
                ? Object.assign({}, c, {type: 'button', fieldName: 'subjectName', typeAttributes: {label: {fieldName: 'subjectName'}, variant: 'base', name: 'emailsubject', tooltip: {fieldName: 'subjectName'}}})
                : c);
        }
        let parentThis = this;
        this.template.addEventListener('click',function(e){              
                console.log(parentThis.popoverFilterCheckbox)
                if(!e.target.closest(".myfilter") && parentThis.popoverFilterCheckbox ){
                    parentThis.closepopoverHandleClick()
                    console.log('check2')    
                }          
            });   
    }
    
}