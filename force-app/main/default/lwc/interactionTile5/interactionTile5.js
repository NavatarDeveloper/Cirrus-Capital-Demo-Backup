import { LightningElement, api } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class InteractionTile5 extends NavigationMixin(LightningElement) {
    @api recordId;

    connectedCallback() {
        if(this.recordId=='a0C8a00000yVm6pEAC') {
            this.interactions = [
                {
                    badge: '08/08/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Introduction to Financial Restructuring Project with MediaKind',
                    description: 'Face-to-face meeting at MediaKind\'s Toronto office with their CFO, Alan Tremblay. Christine Wilkinson and Robert Lozano provided an outline of the restructuring process and its potential benefits'
                },
                {
                    badge: '01/08/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Reviewing MediaKind\'s Financials',
                    description: 'Video call spearheaded by Richard Fisher with Alan Tremblay to dive deep into MediaKind\'s financial strengths and areas of concern'
                },
                {
                    badge: '07/27/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Challenges & Opportunities in Restructuring',
                    description: 'Mark Stanley and Michele Chandler met face-to-face with MediaKind\'s financial team to discuss potential challenges and the opportunities that come with the restructuring'
                },
                {
                    badge: '07/22/2022',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Finalizing Restructuring Strategy',
                    description: 'Email thread between Robert Lozano and Alan Tremblay detailing the final strategy for the financial restructuring, along with a proposed timeline'
                }
            ]
        }

        else if(this.recordId=='a0C8a00000yVm6kEAC') {
            this.interactions = [
                {
                    badge: '08/08/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Kick-Off Meeting: USNR Diligence Project',
                    description: 'Robert Lozano and Mark Stanley held a face-to-face meeting at USNR\'s US headquarters with its COO, Stephen Black. The purpose, scope, and methodology of the diligence process were outlined.'
                },
                {
                    badge: '01/08/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Clarification on USNR\'s Operational Insights',
                    description: 'Video call where Christine Wilkinson and Richard Fisher sought clarity on certain operational facets of USNR to refine the diligence process'
                },
                {
                    badge: '07/27/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Presentation of Preliminary Diligence Findings',
                    description: 'Michele Chandler and Robert Lozano presented the initial findings of the diligence process in a face-to-face meeting, highlighting key insights and areas of interest'
                },
                {
                    badge: '07/22/2022',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Final Steps & Forward Strategy for USNR',
                    description: 'Email communication between Mark Stanley and Stephen Black detailing the final steps in the diligence process and how the insights would be used for USNR\'s strategic initiatives'
                }
            ]
        }

        else if(this.recordId=='a0C8a00000yVm6uEAC') {
            this.interactions = [
                {
                    badge: '08/08/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Rosboro Audit Wrap-Up & Final Report',
                    description: 'Christine Wilkinson emailed Pierre Dubois and Emilie Leroux the finalized audit report, highlighting key findings and recommendations. A follow-up meeting was proposed to discuss the report in-depth'
                },
                {
                    badge: '01/08/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Rosboro Audit: Feedback & Recommendations Session',
                    description: 'Mark Stanley and Michele Chandler met with the executive team of Rosboro in a face-to-face meeting in Paris. They shared feedback on the financial practices observed and suggested improvements for more streamlined operations'
                },
                {
                    badge: '07/27/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Review of Rosboro\'s Financial Documents',
                    description: 'Richard Fisher led a video call with Pierre Dubois and his team to discuss the preliminary findings and gather more data for the audit, ensuring that all relevant financial documents were accessible'
                },
                {
                    badge: '07/22/2022',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Initiation of Audit Project for Rosboro Company',
                    description: 'A face-to-face meeting was held at Rosboro\'s Parisian office with their Finance Head, Pierre Dubois. Robert Lozano and Christine Wilkinson introduced the scope and goals of the audit project'
                }
            ]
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

    meetingCallEmailViewpopupCarousal(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop-Carousal');
        objChild.openModal(this.recordId);
    }

    meetingCallEmailViewpopup(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal();
    }

    meetingCallEmailViewpopup1(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop');
        objChild.openModal1();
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
            button.slds-button.slds-button_neutral {
                border-color: #ccc !important;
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