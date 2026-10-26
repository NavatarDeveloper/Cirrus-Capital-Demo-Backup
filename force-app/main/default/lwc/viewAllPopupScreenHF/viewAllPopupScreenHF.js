import { api, LightningElement, track } from 'lwc';

import GoldmanSachsGroupIntractionViewAll from '@salesforce/resourceUrl/GoldmanSachsGroupIntractionViewAll';
import GoldmanSachsGroupIntractionDetail from '@salesforce/resourceUrl/GoldmanSachsGroupIntractionDetail';
import lindsayMcCrackenIntractionDetail from '@salesforce/resourceUrl/lindsayMcCrackenIntractionDetail';
import RenewablesEnergyPage4IntractionViewAll from '@salesforce/resourceUrl/RenewablesEnergyPage4IntractionViewAll';
import RenewablesEnergyPage2IntractionViewAll from '@salesforce/resourceUrl/RenewablesEnergyPage2IntractionViewAll';
import AllianzAllInteractionJSONDataHF from '@salesforce/resourceUrl/AllianzAllInteractionJSONDataHF';
import CirrusHFFundIVAllInteraction from '@salesforce/resourceUrl/CirrusHFFundIVAllInteraction';
import TopAAACreditProductsIntractionViewAll from '@salesforce/resourceUrl/TopAAACreditProductsIntractionViewAll';




export default class ViewAllPopupScreenHF extends LightningElement {

    @api recordId;
    @api interaction=false;
    @api timeRef=false; 
    @api tier=false; 
    @api timeRefname='';
    @api propertyValue='';
    @track data = [];

    headerText='';
    popoverFilterCheckbox = false;
    get checkBoxOptions() {
        return [
            { label: 'Email', value: 'option1' },
            { label: 'Meetings', value: 'option2' },
            { label: 'Calls', value: 'option3' },
        ];
    }
  
    myData2 = [
       
        {dynamicIcon: 'utility:email', date: '01/08/21', nameName: 'Senture', details: 'From: tbattersby@HL.com To: cwilkinson@cirruscapitals.com Christine, hope all is well. I want to let you know that I\'ve been talking to a BPO company, Senture. The talks are getting serious where I think the company will be on the market soon. Give me a call if you want to chat about Senture Best, Tom Battersby Director',  participants:'Tom Battersby',tags: 'Senture'},
       
     ];
       columns = [ 
        { label: 'Type', type: 'text',initialWidth: 50, cellAttributes: { alignment: 'center' ,iconName: {fieldName: 'dynamicIcon'}}, hideDefaultActions: true,  }, 
    
        { label: 'Date', fieldName: 'date', type: 'text', initialWidth: 110, sortable: false,wrapText: true,hideDefaultActions: false,class: { fieldName: 'slds-border_left' }},
    
        { label: 'Subject', fieldName: 'name',  type: 'button',  hideDefaultActions: true, sortable: false, typeAttributes: { label: { fieldName: 'nameName', }, variant: 'base', name: 'callname', tooltip: { fieldName: 'nameName' } } },

        { label: 'Details', fieldName: 'Details',wrapText: true,hideDefaultActions: false, initialWidth: 450,type: 'text', typeAttributes: { label: { fieldName: 'Details' }, target: '_blank',name:'Details', tooltip: { fieldName: 'Details' }, title: { fieldName: 'Details' }},cellAttributes:{ class: 'text-black detail-text'}},
    
        { label: 'Participants', fieldName: 'Participants', type: 'button',wrapText: true,hideDefaultActions: false, variant: 'base',typeAttributes: {label: {fieldName: 'Participants', }, variant: 'base',name:'participanttag', target: '_blank', tooltip: {fieldName: 'Participants'}}},
        
        { label: 'Tags', fieldName: 'Tags',wrapText: true,hideDefaultActions: false, type: 'button',variant: 'base',typeAttributes: {label: {fieldName: 'Tags', }, variant: 'base',name:'participanttag',  target: '_blank', tooltip: {fieldName: 'Tags'}}},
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
        if (event.detail.action.name === 'callname') {
            const objChild = this.template.querySelector('c-all-Interaction-View-Pop-H-F');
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
            if(this.interaction==true)
            {
                
            

                if(this.recordId=='0018c000031nka7AAA'){
                    this.headerText = 'All Interactions With Goldman Sachs Group';
                    fetch(GoldmanSachsGroupIntractionViewAll)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                //alert(this.recordId);
                if(this.recordId=='0018c0000340jL6AAI') {
                    this.headerText = 'All Interactions With Allianz';
                    fetch(AllianzAllInteractionJSONDataHF) 
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));
                        });
                }

                else if(this.recordId=='0038c00003WG2n4AAD'){
                    this.headerText = 'All Interactions With Lindsay McCracken';
                    fetch(GoldmanSachsGroupIntractionViewAll)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId=='a1Y8c00000FfQuOEAV'){
                    this.headerText = 'All Interactions With T-Mobile USA Inc.';
                    fetch(GoldmanSachsGroupIntractionViewAll)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId=='a1Y8c00000EcDQTEA3') {
                    this.headerText = 'All Interactions With Cirrus Fund IV';
                    fetch(CirrusHFFundIVAllInteraction)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId=='a1Y8c00000EcDQSEA3'){
                    this.headerText = 'All Interactions With BCRED AAA CLO';
                    fetch(GoldmanSachsGroupIntractionViewAll)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId=='a1Z8c00000K28zmEAB'){
                    this.headerText = 'All Interactions With Renewable Revolution';
                    fetch(GoldmanSachsGroupIntractionViewAll)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId=='a0p8c00000C01yMAAR'){
                    this.headerText = 'All Interactions With Renewables Energy Page 4';
                    fetch(RenewablesEnergyPage4IntractionViewAll)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId=='a0p8c00000C06NOAAZ'){
                    this.headerText = 'All Interactions With Top Sales Relationships';
                    fetch(RenewablesEnergyPage4IntractionViewAll)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId=='a0p8c00000C01yIAAR'){
                    this.headerText = 'All Interactions With Renewables Energy Page 3';
                    fetch(RenewablesEnergyPage4IntractionViewAll)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId=='a0p8c00000C01yHAAR'){
                    this.headerText = 'All Interactions With Renewables Energy Page 2';
                    fetch(RenewablesEnergyPage2IntractionViewAll)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId=='a0p8c00000C000GAAR'){
                    this.headerText = 'All Interactions With Renewables Energy Page 1';
                    fetch(RenewablesEnergyPage2IntractionViewAll)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId=='a0p8c00000Bd6TtAAJ'){
                    this.headerText = 'All Interactions With Top AAA Credit Products';
                    fetch(TopAAACreditProductsIntractionViewAll)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                
            }
             
            else if(this.interaction==false && this.timeRef==true){
                if(this.recordId=='0018c000031nka7AAA'){
                    this.headerText = 'Interaction Details';
                    fetch(GoldmanSachsGroupIntractionDetail)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

                else if(this.recordId=='0038c00003WG2n4AAD'){
                    this.headerText = 'Interaction Details';
                    fetch(lindsayMcCrackenIntractionDetail)
                        .then((res) => res.json())
                        .then((data) => {
                            this.data = JSON.parse(JSON.stringify(data));   
                        });
                }

            }

                
           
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