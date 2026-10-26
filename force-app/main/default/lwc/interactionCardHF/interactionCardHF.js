import { LightningElement, api } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class InteractionCardHF extends NavigationMixin(LightningElement) {
    @api recordId;
    isModalNotification = false;
    isNoInraction = false;

    
    //add added by tushant for modal pop-up 29-12-2022
    handleMettingClick(){
        //alert("testing");
        this.isModalNotification=true;
    }

    handleNoClick(){
        this.isModalNotification=false;
    }

    handleYesClick(){
        var compDefinition = {
            componentDef: "c:allInteractions",
            attributes: {
                propertyValue: "500",
            }
        };
     
        var encodedCompDef = btoa(JSON.stringify(compDefinition));
        this[NavigationMixin.Navigate]({
            type: 'standard__webPage',
            attributes: {
                url: '/one/one.app#' + encodedCompDef
            }
        });
       
    }

    connectedCallback() {
        if(this.recordId=='0018c000032HZI7AAO' || this.recordId=='0018c000032HZIqAAO' || this.recordId == 'a1Y8c00000G6HvzEAF') {
            this.isNoInraction = true;
            /*this.interactions = [
                {
                    badge: '01/03/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'RAAY Global Investments update',
                    description: ''
                },
                {
                    badge: '01/10/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Discuss Fund IV and Fund III',
                    description: 'Had a productive call with Margot at CalSTRS team\nMain discussion points:\n• We discussed Cirrus IR Fund III performance\n• We then discussed their possible commitment to Cirrus IR Fund IV\nMargot was happy with the performance of Fund III while had some concerns that there was too much exposure to the renewables sector.\nWe then discussed their commitment to Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they\'ve finished reviewing the first set of documents. Margot they they\'re getting close to their allocation limits for private equity and needs to decide how much they can commit.'
                },
                {
                    badge: '11/08/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Year End Discussion',
                    description: 'Met with Michael and Tiffany. The agenda was to discuss the following co-investment opportunities:\n- Senture\n- Aksia\n- Fund IV\n\nThey defintely want to move ahead with Senture but are not sure about the Aksia investment. We ran out of time to discuss Fund IV and this will need to be rescheduled. Interestingly Margot mentioned that they will be looking at ESG investments soon'
                },
                {
                    badge: '09/15/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Tracy: George Catchup',
                    description: 'Met with Tracy to discuss our overall performance. Spent the first half of the meeting discussing our portfolio and investment pipeline. She was quite interested in the kind of companies we are targeting, especially in energy and renewables. She said that they are bring on a new investment officer focused on direct investments. I mentioned Polyzen and Cisive as examples of two innovating companies.'
                }
            ]*/
        }
        
        else if(this.recordId=='0018c0000340jL6AAI') {
            this.interactions = [
                {
                    badge: '03/08/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Add Note',
                    utility: 'utility:add',
                    variant: 'brand',
                    title: 'Allianz - Quarterly Catchup',
                    description: ''
                },
                {
                    badge: '01/10/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Allianz - Discuss Fund IV and Fund III',
                    description: 'Had a productive call with Margot at CalSTRS team Main discussion points:\n • We discussed Cirrus IR Fund III performance\n • We then discussed their possible commitment to Cirrus IR Fund IV Margot was happy with the performance of Fund III while had some concerns that there was too much exposure to the renewables sector.\n We then discussed their commitment to Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they’ve finished reviewing the first set of documents.\n Margot they they’re getting close to their allocation limits for private equity and needs to decide how much they can commit.\n The meeting ran over – most likely they will schedule a follow up next month'
                },
                {
                    badge: '09/08/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Discussion on Portfolio',
                    description: 'Had a meeting with Harry and Ralph. Their focus is on direct real estate investments. Ralph just joined the firm a couple of months back.\n\nHarry mentioned that their plan for this year is to invest about $100 million with us. They want to diversify these investments across multiple real estate types. Based on our conversation we discussed Grove Park Properties as well as the commercial space at 196-206 Union Street. Both these are investments that fit within their criteria. We also discussed how we could help them create a portfolio basket for this year.\nAs a follow up we will be sending them ppms for these investments as well as set up a meeting next month to go over our strategy'
                },
                {
                    badge: '08/08/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Allianz - Investment Opportunities',
                    description: 'Met with Margot, Michael and Tiffany.\n The agenda was to discuss the following co-investment opportunities:\n - Senture\n - Aksia\n - Fund IV\n\n They defintely want to move ahead with Senture but are not sure about the Aksia investment. We ran out of time to discuss Fund IV and this will need to be rescheduled. Interestingly Margot mentioned that they will be looking at ESG investments soon'
                }
            ]
        }

        else if(this.recordId=='a1Y8c00000EcDQTEA3') {
            this.interactions = [
                {
                    badge: '03/08/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Add Note',
                    utility: 'utility:add',
                    variant: 'brand',
                    title: 'Quarterly Catchup with Calstrs',
                    description: ''
                },
                {
                    badge: '01/10/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Discuss Fund IV and Fund III',
                    description: 'Had a productive call with Margot at CalSTRS team Main discussion points: • We discussed Cirrus IR Fund III performance • We then discussed their possible commitment to Cirrus IR Fund IV Margot was happy with the performance of Fund III while had some concerns that there was too much exposure to the renewables sector. We then discussed their commitment to Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they’ve finished reviewing the first set of documents. Margot they they’re getting close to their allocation limits for private equity and needs to decide how much they can commit. The meeting ran over – most likely they will schedule a follow up next month'
                },
                {
                    badge: '08/08/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'PPM Update',
                    description: 'Met with John and went over his questions about the PPM. He mentioned that Dartmouth has been increasingly focused on ESG investments and had lots of questions about our investment strategy'
                },
                {
                    badge: '07/20/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Presentation to KPPA',
                    description: 'Met the investment committee headed by Maggie Smalls. We went over our deck that we had created in preparation for the meeting. The committee was engaged throughout and had many questions'
                }
            ]
        }

        else if(this.recordId=='0018c000031nka7AAA') {
            this.isNoInraction = false;
            this.interactions = [
                {
                    badge: '05/12/2024',
                    icon: 'utility:date_input',
                    buttonLabel: 'Add Note',
                    utility: 'utility:add',
                    variant:'brand',
                    title: 'Call with Lindsay McCracken',
                    description: ''
                },
                {
                    badge: '01/04/2023',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Investing in Renewables',
                    description: 'From: Emily White (Morgan Stanley) To: Michael Johnson (Sculptor Capital Management) Subject: Strategic Opportunity in BioFuture Healthcare Convertible Bonds Body: Hi Michael, The healthcare sector is poised for significant innovations, and BioFuture\'s latest offering in convertible bonds presents a valuable entry point. Their focus on pioneering healthcare technologies could yield high returns. We suggest a deep dive into this opportunity soon. Regards, Emily White, Morgan Stanley'
                },
                {
                    badge: '12/05/2022',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'BBB Rated Options',
                    description: 'From: Chris Green (J.P. Morgan) To: Linda Hill (Brookfield Oaktree Holdings) Subject: Tech Frontier: Invest in Quantum Computing Co. Futures Body: Linda, As we scout the horizon of technological advancements, Quantum Computing Co. futures stand out. Their recent breakthroughs in quantum processing speed place them well ahead of competitors. Investing now could secure substantial future benefits. Cheers, Chris Green, J.P. Morgan'
                },
                {
                    badge: '10/15/2022',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'AA product',
                    description: 'From: Robert Lee (Credit Suisse) To: Sarah Fox (BlackRock) Subject: Explore Sustainable Building with EcoBuild Construction Co. Body: Sarah, In line with our focus on sustainable investment opportunities, EcoBuild Construction Co.\'s approach to eco-friendly building materials presents a promising prospect. Their distressed debt is undervalued, providing a strategic investment point for forward-thinking portfolios. Kind regards, Robert Lee, Credit Suisse'
                }
            ]
        } 
        

        else if(this.recordId=='a1Y8c00000EcDQSEA3') {
            this.isNoInraction = false;
            this.interactions = [
                {
                    badge: '07/05/2024',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    variant:'neutral',
                    title: 'Discuss investment opportunities',
                    description: 'Met with Margot and Harry to discuss the portfolio of opportunities. Allianz is looking to diversify their risk portfolio. We mentioned that the credit market may be a good option. And since they don’t want to take excessive risk, some of the AAA products like BCRED and VSTQ might be worth looking into'
                },
                {
                    badge: '06/25/2024',
                    icon: 'utility:call',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Catch up Call',
                    description: 'Spoke with Suzie as part of our quarterly catchup. She mentioned that there has been an uptick in the energy sector, especially renewables. There is a surge of good AAA products expected in the market later this year. She said she will be sending me information about BRCRED and that I should seriously consider it'
                },
                {
                    badge: '06/04/2024',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Opportunity in Renewables',
                    description: 'From: Suzie Patterson To: Eric Davidson Subject: Opportunity in Renewables Body: Hi Eric, Attached are 3 products that you will find interesting. I’ll talk about BRCRED with you tomorrow but in the meantime you should also look at JPCRED and ASPN – I feel both are very good options for their pricing and also offers investors an option to diversify into higher risk credit options'
                },
                {
                    badge: '5/05/2024',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Investment Decision',
                    description: 'Met with Tim, Scott and Amy to go over their questions regarding investing in BRCRED. Calstrs was considering this along with their investment in Cirrus Fund IV. They have a new compliance requirement for which they need additional information. That is the only hold up since the investment has been approved by the IC'
                }
            ]
        } 

        else if(this.recordId=='0038c00003WG2n4AAD' || this.recordId=='a1Y8c00000FfQuOEAV' || this.recordId=='a1Z8c00000K28zmEAB') {
            this.isNoInraction = false;
            this.interactions = [
                {
                    badge: '01/05/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Add Note',
                    utility: 'utility:add',
                    variant:'brand',
                    title: 'Call with Lindsay McCraken',
                    description: ''
                },
                {
                    badge: '01/04/2023',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Strategic Opportunity in BioFuture Healthcare Convertible Bonds',
                    description: 'From: Emily White (Morgan Stanley) To: Michael Johnson (Sculptor Capital Management) Subject: Strategic Opportunity in BioFuture Healthcare Convertible Bonds Body: Hi Michael, The healthcare sector is poised for significant innovations, and BioFuture\'s latest offering in convertible bonds presents a valuable entry point. Their focus on pioneering healthcare technologies could yield high returns. We suggest a deep dive into this opportunity soon. Regards, Emily White, Morgan Stanley'
                },
                {
                    badge: '12/05/2022',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Tech Frontier: Invest in Quantum Computing Co. Futures',
                    description: 'From: Chris Green (J.P. Morgan) To: Linda Hill (Brookfield Oaktree Holdings) Subject: Tech Frontier: Invest in Quantum Computing Co. Futures Body: Linda, As we scout the horizon of technological advancements, Quantum Computing Co. futures stand out. Their recent breakthroughs in quantum processing speed place them well ahead of competitors. Investing now could secure substantial future benefits. Cheers, Chris Green, J.P. Morgan'
                },
                {
                    badge: '10/15/2022',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Explore Sustainable Building with EcoBuild Construction Co.',
                    description: 'From: Robert Lee (Credit Suisse) To: Sarah Fox (BlackRock) Subject: Explore Sustainable Building with EcoBuild Construction Co. Body: Sarah, In line with our focus on sustainable investment opportunities, EcoBuild Construction Co.\'s approach to eco-friendly building materials presents a promising prospect. Their distressed debt is undervalued, providing a strategic investment point for forward-thinking portfolios. Kind regards, Robert Lee, Credit Suisse'
                }
            ]
        } 

        else if(this.recordId=='a0p8c00000C01yMAAR' || this.recordId=='a0p8c00000C01yIAAR' || this.recordId=='a0p8c00000C06NOAAZ') {
            this.isNoInraction = false;
            this.interactions = [
                {
                    badge: '01/05/2024',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'GreenTech Innovations Ltd. Options',
                    description: 'Today, we received exclusive insights from one of our seasoned traders at Morgan Stanley regarding the potential game-changer, GreenTech Innovations Ltd. options. In a captivating exchange, our trader shared intricate details about market sentiment, emerging trends, and competitor strategies. Their expertise illuminated the unique investment thesis behind GreenTech, capturing the attention of our discerning client. As our trader painted a vivid picture of opportunity, it became evident that GreenTech is not just another option; it\'s a catalyst for sustainable innovation with substantial upside potential. Our client, known for their strategic foresight, is now eager to explore this promising avenue further. Morgan Stanley continues to lead the way in uncovering lucrative opportunities that transcend conventional wisdom.'
                },
                {
                    badge: '01/05/2024',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Investment in NorthWind Energy Corp. for Renewable Growth',
                    description: 'From: John Doe (Goldman Sachs) To: Alex Smith (The D.E. Shaw Group) Subject: Investment in NorthWind Energy Corp. for Renewable Growth Body: Dear Alex, With the increasing demand for renewable energy, we believe NorthWind Energy Corp. stands out as a strong investment opportunity. Their recent expansion in wind turbine installations across Europe is a testament to their commitment and expertise in the renewable sector. We recommend considering a strategic position in NorthWind to capitalize on this growing trend. Best Regards, John Doe, Goldman Sachs'
                },
                {
                    badge: '01/04/2024',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Strategic Opportunity in BioFuture Healthcare Convertible Bonds',
                    description: 'From: Emily White (Morgan Stanley) To: Michael Johnson (Sculptor Capital Management) Subject: Strategic Opportunity in BioFuture Healthcare Convertible Bonds Body: Hi Michael, The healthcare sector is poised for significant innovations, and BioFuture\'s latest offering in convertible bonds presents a valuable entry point. Their focus on pioneering healthcare technologies could yield high returns. We suggest a deep dive into this opportunity soon. Regards, Emily White, Morgan Stanley'
                },
                {
                    badge: '12/05/2023',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Tech Frontier: Invest in Quantum Computing Co. Futures',
                    description: 'From: Chris Green (J.P. Morgan) To: Linda Hill (Brookfield Oaktree Holdings) Subject: Tech Frontier: Invest in Quantum Computing Co. Futures Body: Linda, As we scout the horizon of technological advancements, Quantum Computing Co. futures stand out. Their recent breakthroughs in quantum processing speed place them well ahead of competitors. Investing now could secure substantial future benefits. Cheers, Chris Green, J.P. Morgan'
                }
            ]
        } 

        else if(this.recordId=='a0p8c00000C01yHAAR' || this.recordId=='a0p8c00000C000GAAR') {
            this.isNoInraction = false;
            this.interactions = [
               
                {
                    badge: '01/05/2024',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Investment in NorthWind Energy Corp. for Renewable Growth',
                    description: 'From: John Doe (Goldman Sachs) To: Alex Smith (The D.E. Shaw Group) Subject: Investment in NorthWind Energy Corp. for Renewable Growth Body: Dear Alex, With the increasing demand for renewable energy, we believe NorthWind Energy Corp. stands out as a strong investment opportunity. Their recent expansion in wind turbine installations across Europe is a testament to their commitment and expertise in the renewable sector. We recommend considering a strategic position in NorthWind to capitalize on this growing trend. Best Regards, John Doe, Goldman Sachs'
                },
                {
                    badge: '01/04/2024',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Strategic Opportunity in BioFuture Healthcare Convertible Bonds',
                    description: 'From: Emily White (Morgan Stanley) To: Michael Johnson (Sculptor Capital Management) Subject: Strategic Opportunity in BioFuture Healthcare Convertible Bonds Body: Hi Michael, The healthcare sector is poised for significant innovations, and BioFuture\'s latest offering in convertible bonds presents a valuable entry point. Their focus on pioneering healthcare technologies could yield high returns. We suggest a deep dive into this opportunity soon. Regards, Emily White, Morgan Stanley'
                },
                {
                    badge: '12/05/2023',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Tech Frontier: Invest in Quantum Computing Co. Futures',
                    description: 'From: Chris Green (J.P. Morgan) To: Linda Hill (Brookfield Oaktree Holdings) Subject: Tech Frontier: Invest in Quantum Computing Co. Futures Body: Linda, As we scout the horizon of technological advancements, Quantum Computing Co. futures stand out. Their recent breakthroughs in quantum processing speed place them well ahead of competitors. Investing now could secure substantial future benefits. Cheers, Chris Green, J.P. Morgan'
                },
                {
                    badge: '10/15/2023',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Explore Sustainable Building with EcoBuild Construction Co.',
                    description: 'From: Robert Lee (Credit Suisse) To: Sarah Fox (BlackRock) Subject: Explore Sustainable Building with EcoBuild Construction Co. Body: Sarah, In line with our focus on sustainable investment opportunities, EcoBuild Construction Co.\'s approach to eco-friendly building materials presents a promising prospect. Their distressed debt is undervalued, providing a strategic investment point for forward-thinking portfolios. Kind regards, Robert Lee, Credit Suisse'
                }
            ]
        } 


        else if(this.recordId=='a0p8c00000Bd6TtAAJ') {
            this.isNoInraction = false;
            this.interactions = [
               
                {
                    badge: '07/05/2024',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Discuss investment opportunities',
                    description: 'Met with Margot and Harry to discuss the portfolio of opportunities. Allianz is looking to diversify their risk portfolio. We mentioned that the credit market may be a good option. And since they don’t want to take excessive risk, some of the AAA products like BCRED and VSTQ might be worth looking into'
                },
                {
                    badge: '06/25/2024',
                    icon: 'utility:call',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Catch up Call',
                    description: 'Spoke with Suzie as part of our quarterly catchup. She mentioned that there has been an uptick in the energy sector, especially renewables. There is a surge of good AAA products expected in the market later this year. She said she will be sending me information about BRCRED and that I should seriously consider it'
                },
                {
                    badge: '06/04/2024',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Opportunity in Renewables',
                    description: 'From: Suzie Patterson To: Eric Davidson Subject: Opportunity in Renewables Body: Hi Eric, Attached are 3 products that you will find interesting. I’ll talk about BRCRED with you tomorrow but in the meantime you should also look at JPCRED and ASPN – I feel both are very good options for their pricing and also offers investors an option to diversify into higher risk credit options'
                },
                {
                    badge: '05/05/2024',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Investment Decision',
                    description: 'Met with Tim, Scott and Amy to go over their questions regarding investing in BRCRED. Calstrs was considering this along with their investment in Cirrus Fund IV. They have a new compliance requirement for which they need additional information. That is the only hold up since the investment has been approved by the IC'
                }
            ]
        } 

      

      

    }

    viewallPop(){
        //alert(this.recordId)
        var compDefinition = {
            //componentDef: "c:viewAllPopupScreen",
            componentDef: "c:viewAllPopupScreenHF",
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

    callViewpopup(){
        const objChild = this.template.querySelector('c-view-Call-Popup');
        objChild.openModal();
    }

    meetingCallEmailViewpopupCarousal(){
        const objChild = this.template.querySelector('c-view-Meeting-Call-Email-Pop-Carousal-H-F');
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
        const objChild = this.template.querySelector('c-add-Note-Meeting-Call-Email-Pop-H-F');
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