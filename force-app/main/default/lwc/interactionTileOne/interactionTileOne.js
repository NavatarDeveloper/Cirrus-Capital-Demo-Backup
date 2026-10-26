import { LightningElement, api } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class InteractionTileOne extends NavigationMixin(LightningElement) {
    @api recordId;

    connectedCallback() {
        if(this.recordId=='a0p3t00000ZztLVAAZ' || this.recordId=='a0p3t00000ZztLaAAJ') {
            this.interactions = [
                {
                    badge: '01/03/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'RAAY Global Investments update',
                    description: 'During the meeting held on [01/03/2023], we had the opportunity to engage with the team from RAAY Global Investments, represented by [RAAY Global Investments Team]. Additionally, they introduced us to a prominent consultant firm, SPA Capital, represented by [SPA Capital Representative]. The purpose of the meeting was to discuss potential investment opportunities and explore synergies between our firms.\n\nKey Discussion Points:\nInvestment in Our Fund:\nRAAY Global Investments expressed keen interest in exploring investment opportunities in our fund. They were particularly impressed with our track record, investment strategy, and the potential for long-term growth. They sought further information regarding our fund\'s performance, risk management practices, and the alignment of our investment goals with their client base.\n\nSynergies and Collaboration:\nBoth parties recognized the potential for collaboration and synergies. RAAY Global Investments shared their expertise in certain market segments and highlighted areas where our fund\'s investment focus aligns well with their investment thesis. We discussed the possibility of sharing industry insights, conducting joint due diligence on investment opportunities, and exploring co-investment opportunities in the future.\n\nIntroduction to SPA Capital:\nRAAY Global Investments introduced us to SPA Capital, a renowned consultant firm with deep industry expertise. SPA Capital specializes in providing strategic advice and financial services to institutional investors. They have successfully facilitated numerous investment transactions and offer valuable insights into market trends and investment opportunities.\n\nAction Items:\nFollow-up with RAAY Global Investments: We will promptly follow up with RAAY Global Investments to provide additional information regarding our fund\'s performance, risk management practices, and investor relations materials. This will help them evaluate potential investment opportunities and address any outstanding queries.\n\nExplore Collaboration Opportunities: We will engage with RAAY Global Investments to explore potential areas of collaboration, such as sharing industry insights, conducting joint due diligence, and evaluating co-investment opportunities. This will allow us to leverage each other\'s strengths and enhance the overall investment process.\n\nConnect with SPA Capital: We will initiate contact with SPA Capital and schedule a separate meeting to discuss potential synergies and explore opportunities for collaboration. This will involve exchanging information, understanding their investment preferences, and evaluating ways to benefit from their expertise and network.\n\nConclusion:\nThe meeting with RAAY Global Investments and the introduction to SPA Capital was productive and promising. We are excited about the potential investment opportunities and collaboration prospects that lie ahead. We will proceed with the agreed-upon action items and maintain open lines of communication with both RAAY Global Investments and SPA Capital to explore further synergies and evaluate potential partnerships.'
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
            ]
        } else if(this.recordId=='0018c00002q9yZTAAY') {
            this.interactions = [
                {
                    badge: '02/06/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Add Note',
                    utility: 'utility:add',
                    variant: 'brand',
                    title: 'Fund Performance Review with Cambridge Associates',
                    description: 'Robert and Margot met to discuss fund performance. Cambridge Associates provided analysis on fund returns.'
                },
                {
                    badge: '10/06/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Co-investment Opportunity with Mercer Consulting',
                    description: 'Christine met with Christopher and Mercer Consulting to discuss co-investment opportunities in emerging markets.'
                },
                {
                    badge: '14/06/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Intro Meeting with Polyzen for Co-investment',
                    description: 'Michele and Harry reviewed co-investment opportunities with Polyzen, discussing risk-reward and growth potential.'
                },
                {
                    badge: '22/06/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Due Diligence Support from MVision',
                    description: 'Richard collaborated with MVision for due diligence on a potential fund investment.'
                }
            ]
        } else if(this.recordId=='0013t00002gonbrAAA') {
            this.interactions = [
                {
                    badge: '03/08/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Add Note',
                    utility: 'utility:add',
                    variant: 'brand',
                    title: 'Allianz India – Quarterly Catchup',
                    description: ''
                },
                {
                    badge: '01/10/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Allianz India - Discuss Fund IV and Fund III',
                    description: 'Had a productive call with Margot at CalSTRS team Main discussion points:\n • We discussed Cirrus IR Fund III performance\n • We then discussed their possible commitment to Cirrus IR Fund IV Margot was happy with the performance of Fund III while had some concerns that there was too much exposure to the renewables sector.\n We then discussed their commitment to Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they’ve finished reviewing the first set of documents.\n Margot they they’re getting close to their allocation limits for private equity and needs to decide how much they can commit.\n The meeting ran over – most likely they will schedule a follow up next month'
                },
                {
                    badge: '09/08/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Allianz India - Quarterly Performance',
                    description: 'Met with Margot to discuss our overall performance.\n Spent the first half of the meeting discussing our portfolio and investment pipeline.\n Margot was quite interested in the kind of companies we are targeting. She said that they are bring on a new investment officer focused on direct investments.\n I mentioned Polyzen and Cisive as examples of two innovating companies. Margot also mentioned that they are talking with Mercer Consulting to assist them with investments next year'
                },
                {
                    badge: '08/08/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Allianz Singapore - Investment Opportunities',
                    description: 'Met with Margot, Michael and Tiffany.\n The agenda was to discuss the following co-investment opportunities:\n - Senture\n - Aksia\n - Fund IV\n\n They defintely want to move ahead with Senture but are not sure about the Aksia investment. We ran out of time to discuss Fund IV and this will need to be rescheduled. Interestingly Margot mentioned that they will be looking at ESG investments soon'
                }
            ]
        } else if(this.recordId=='0013t00002gonbqAAA') {
            this.interactions = [
                {
                    badge: '12/01/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Allianz South Korea - Investment Opportunities',
                    description: 'From: rfisher@cirruscapitals.com\n To: Margot Wirth [mailto:mwirth@calstrs.com]\n Great. \nTomorrow at 1pm ET works well. Will send invite now. Look forward to connecting.\n Richard Fisher\n Partner\n Cirrus Capitals\n\n O: 310.228.9579 |M: 650.464.0793\n rfisher@cirruscapitals.com <mailto:rfisher@cirruscapitals.com> | www.cirruscapitals.com\n From: Margot Wirth [mailto:mwirth@calstrs.com]\n Sent: Tuesday, October 31, 2017 12:55 PM\n To: Fisher,\n Richard <rfisher@cirruscapitals.com>\n Subject: RE: Catching Up Hi Margot,\n Good to hear from you. I am free tomorrow before 130pm ET or Thursday afternoon ET. Let me know if any of these times work for you. Look forward to catching up.\n\n Regards,\n Margot'
                },
                {
                    badge: '06/08/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Allianz South Korea - Co-Investment Opportunities',
                    description: 'Met with Harry at his office.\n The agenda was to understand their interest in co-investments and to present some of the opportunities that we currently have. Harry mentioned that even though they have not historically looked at co-investments, it is going to be an increased focus for them in the future.\n We presented an overview of the existing co-investment opportunities for reference. At this time, Calstrs is more in an information gathering phase – we don’t expect any active participation until 2024'
                },
                {
                    badge: '03/15/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Allianz South Korea - PPM for Cirrus IR Fund III',
                    description: 'Hi Ralph,\n As discussed in our call with Harry, I am sending you the PPM for our last fund.\n This will give you an idea of how the fund was structured and the terms that were offered to investors. Most of our funds follow a similar model.\n I will set up a follow up call if you have any questions about this Thanks Christine'
                },
                {
                    badge: '01/10/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Allianz South Korea - Introductory Meeting',
                    description: 'Had an introductory meeting with Harry, who oversees the entire investment team for Europe. He recently joined Calstrs Europe after having spent almost 20+ years managing multiple family offices in Germany and France. Overall the meeting went well and he was engaged in the entire discussion. We presented our standard pitch deck'
                }
            ]
        }

        else if(this.recordId=='a0p3t00000bA164AAC') {
            this.interactions = [
                {
                    badge: '01/03/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Solaris Healthcare Meeting',
                    description: 'Ethical and Legal Issues in Nursing: Nurses encounter various ethical and legal dilemmas in their practice, including informed consent, end-of-life care, privacy and confidentiality, and maintaining professional boundaries.\n\nDiversity and Inclusion in Nursing: Embracing diversity and fostering inclusive environments within the nursing profession are essential for providing culturally competent care and promoting equity in healthcare delivery.\n\nRegulatory Compliance: Discuss the evolving regulatory landscape for nursing homes, including licensing requirements, safety regulations, and compliance with federal and state laws, such as those related to patient care, staffing ratios, and quality assurance.\n\nQuality of Care: Explore strategies for maintaining and improving the quality of care provided in nursing homes, such as person-centered care approaches, staff training and development, resident satisfaction surveys, and benchmarking against industry standards.'
                },
                {
                    badge: '01/10/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Avante at Boca Raton Investment',
                    description: 'Address topics related to resident safety, risk assessment, and risk management protocols within nursing homes. Discuss strategies for preventing falls, managing infections, emergency preparedness, and maintaining a safe physical environment.\n\nDiscuss the financial aspects of nursing homes, including revenue streams, reimbursement models, budgeting, and cost management strategies. Explore opportunities for revenue growth and ways to address financial challenges.'
                },
                {
                    badge: '11/08/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Investor Catchup',
                    description: 'Market Analysis: Evaluate the current and projected demand for nursing home services in the target market. Discuss demographic trends, population growth, and the aging population\'s potential impact on the need for nursing home facilities.\n\nInvestment Thesis: Share the investment thesis, including the rationale for investing in the nursing home sector. Discuss factors such as favorable market conditions, potential returns, and alignment with the co-investor\'s investment objectives.\n\nFinancial Projections: Review financial projections, including revenue potential, operating expenses, and cash flow analysis. Discuss assumptions made, growth projections, and potential risks that could impact financial performance.'
                },
                {
                    badge: '09/15/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Consultant catchup',
                    description: 'Explore strategies for maintaining and improving the quality of care provided in nursing homes, such as person-centered care approaches, staff training and development, resident satisfaction surveys, and benchmarking against industry standards.'
                }
            ]
        }

        else if(this.recordId=='a0p3t00000b9zkhAAA') {
            this.interactions = [
                {
                    badge: '01/03/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'NYC travel - Avante at Boca Raton',
                    description: 'Analyze the demographic characteristics of New York City, such as the aging population, population growth trends, and projected demand for nursing services. Explore factors like life expectancy, birth rates, and migration patterns that impact the demand for nursing care.\n\nAssess the size of the nursing market in New York City by considering the number of nursing companies, nursing beds, and service providers. Evaluate the level of competition and market saturation, including both established players and potential new entrants.'
                },
                {
                    badge: '01/10/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'NYC Co-investment - Partners Group',
                    description: 'Discussing the nursing home\'s facility layout, including the number of resident rooms, common areas, therapy rooms, and recreational spaces.\nExploring the range of services provided, such as 24-hour nursing care, medication management, physical therapy, social activities, and support for activities of daily living (ADLs).\nUnderstanding any specialized programs offered, such as dementia care, palliative care, or post-acute rehabilitation, and discussing the qualifications and expertise of the staff in delivering these services.'
                },
                {
                    badge: '11/08/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Investor Dinner',
                    description: 'Demographics: Analyze the demographic characteristics of New York City, such as the aging population, population growth trends, and projected demand for nursing services. Explore factors like life expectancy, birth rates, and migration patterns that impact the demand for nursing care.\n\nMarket Size and Competition: Assess the size of the nursing market in New York City by considering the number of nursing companies, nursing beds, and service providers. Evaluate the level of competition and market saturation, including both established players and potential new entrants.\n\nMarket Demand: Identify the current and future demand for nursing services in New York City. Consider factors such as the aging population, prevalence of chronic diseases, hospital discharge rates, and community care needs. Analyze the supply-demand dynamics and assess the gap between existing capacity and projected demand.\n\nRegulatory Environment: Examine the specific regulations governing nursing companies in New York City. Review licensing requirements, certification standards, reimbursement policies, and any recent regulatory changes that may impact the industry. Discuss how regulatory factors influence market entry, operations, and compliance considerations.\n\nHealthcare Landscape: Evaluate the broader healthcare landscape in New York City, including the presence of hospitals, medical centers, physician networks, and home healthcare providers. Analyze the collaborative opportunities and potential integration of services between nursing companies and other healthcare entities.\n\nMarket Trends and Innovations: Explore the latest trends and innovations within the nursing industry in New York City. Consider advancements in technology, such as electronic health records, telemedicine, remote monitoring, and data analytics. Discuss emerging care models, person-centered approaches, and the incorporation of alternative therapies or integrative medicine.\n\nPayment Systems: Assess the payment systems and reimbursement mechanisms specific to nursing services in New York City. Discuss the impact of Medicare, Medicaid, private insurance, and managed care organizations on the financial landscape of nursing companies. Analyze any recent changes or proposed reforms that may influence payment structures.\n\nConsumer Preferences: Understand the preferences and expectations of consumers in New York City when it comes to nursing care. Consider factors such as location preferences, cultural diversity, language requirements, and specific care needs of the local population. Discuss how nursing companies can tailor their services to meet these preferences.\n\nCommunity Resources and Partnerships: Identify community resources, support networks, and potential partnerships that nursing companies in New York City can leverage. Discuss collaborations with community organizations, government agencies, advocacy groups, and caregiver networks to enhance service delivery and community engagement.\n\nCompetitive Advantage: Evaluate the competitive advantage of nursing companies operating in New York City. Discuss their unique value propositions, specialized services, innovative programs, quality initiatives, and reputation within the local market. Analyze how companies differentiate themselves and their market positioning strategies.'
                },
                {
                    badge: '09/15/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Gulf Coast Village - Introduction',
                    description: 'Reviewing the nursing home\'s history of regulatory compliance and any recent surveys or inspections conducted by government agencies.\nDiscussing their approach to quality improvement, such as staff training programs, regular audits, resident feedback mechanisms, and utilization of best practices.\nExploring the facility\'s participation in quality reporting programs, such as the CMS Nursing Home Compare, and their performance on key quality measures, including staffing levels, resident outcomes, and health inspection ratings.'
                }
            ]
        }

        else if(this.recordId=='0018c00002q9yYMAAY') {
            this.interactions = [
                {
                    badge: '05/02/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Add Note',
                    utility: 'utility:add',
                    variant: 'brand',
                    title: 'Sofinnova Fund Launch Initial Discussion',
                    description: 'Explored potential strategies for Sofinnova\'s upcoming fund launch. MVision suggested timeline and tactics.'
                },
                {
                    badge: '12/02/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'EQT Fundraising Review',
                    description: 'Discussed EQT\'s past fundraising performance and potential enhancements for the next fund cycle.'
                },
                {
                    badge: '19/02/2023',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'NewVest Fund Strategy Brainstorming',
                    description: 'Worked on refining NewVest\'s fundraising approach. Shared insights from other successful campaigns.'
                },
                {
                    badge: '26/02/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Landmark Partners Strategy Re-evaluation',
                    description: 'Explored potential secondary market strategies for Landmark. MVision presented case studies.'
                }
            ]
        }

        else if(this.recordId=='0018c00002q9ybyAAA') {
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
                    badge: '12/10/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Cirrus : Cambridge Connect',
                    description: 'Had a good meeting with Tiffany – she is working with many of our investors including Calstrs. The session was more to educate her on what our investment outlook and plan is for 2023. She was engaged throughout the discussion and had numerous questions for us. She also recently got promoted at Cambridge and will be focusing on clients with our $100 million AUM'
                },
                {
                    badge: '12/01/2022',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Email: Agenda for our meeting next week',
                    description: 'From: rfisher@cirruscapitals.com\nTo: Tiffany Black [mailto:tblack@cambridgeassociates.com]\n\nHi Tiffany,\n\nIn advance of our meeting next week, I am sending you a brief agenda of the topics we would like to cover:\n•	Our perspective / outlook for 2023\n•	New investment strategies\n•	Discussion on common clients\n\nLook forward to meeting you!\n\nRegards,\n\nLauren'
                },
                {
                    badge: '08/10/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Quarterly Catchup with Haines',
                    description: 'Met with Robert to discuss our overall performance. Kevin from Cambridge also joined the meeting. Spent the first half of the meeting discussing our portfolio and investment pipeline. Robert mentioned that they would be open to some direct investment opportunities next year'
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