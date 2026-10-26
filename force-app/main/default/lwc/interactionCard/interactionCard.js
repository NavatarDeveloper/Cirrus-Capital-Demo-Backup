import { LightningElement, api } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class InteractionCard extends NavigationMixin(LightningElement) {
    @api recordId;
    isModalNotification = false;

    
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
        } 
        else if(this.recordId=='a1Z8c00000FLYVxEAP')
        {
            this.isNoInraction=true;
        }

        else if(this.recordId=='001Ka00003zXfFmIAK') {
            this.interactions = [
                {
                    badge: '03/26/2025',
                    icon: 'utility:email',
                    buttonLabel: 'Add Note',
                    utility: 'utility:add',
                    variant: 'brand',
                    title: 'Abridge + Cirrus Capital – Potential Partnership Discussion',
                    description: 'Hi Shiv,\n\nWe’ve been following Abridge’s progress closely and are truly impressed by your innovative use of AI to streamline clinical documentation and improve physician workflows. At Cirrus Capital, we focus on supporting founder-led companies in healthcare IT and believe there could be strong alignment between our investment approach and Abridge’s vision.\n\n	I’d love to find time for a brief introductory conversation and explore whether it makes sense to stay in touch going forward.\n\nWarm regards,\n\nChristine Wilkinson\n\nCirrus Capital'
                },
                {
                    badge: '03/25/2025',
                    icon: 'utility:call',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Attempted Introductory Call – Cirrus Capital x Abridge',
                    description: 'Attempted to connect with Shiv Rao by phone to introduce Cirrus Capital and express interest in Abridge’s growth in the healthcare AI space. Left a voicemail referencing our experience partnering with founder-led companies. No response received as of now.'
                },
                {
                    badge: '03/24/2025',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'LinkedIn Connect Request to Shiv Rao – Abridge',
                    description: 'Sent a LinkedIn request to Shiv Rao with the following message: “Shiv – Impressed by what you’re building at Abridge. Cirrus Capital supports founder-led healthcare companies and would love to connect when the time is right.” No connection yet.'
                },
                // {
                //     badge: '03/24/2025',
                //     icon: 'utility:date_input',
                //     buttonLabel: 'Edit Note',
                //     utility: 'utility:edit',
                //     title: '',
                //     description: ''
                // }
            ]
        }

        else if(this.recordId=='001Ka00003zXfdAIAS') {
            this.interactions = [
                {
                    badge: '04/05/2025',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    //variant: 'brand',
                    title: 'Introductory Discussion – Sterling Solutions Capital Raise & Market Insights',
                    description: 'Met with Chris Power from Houlihan Lokey to discuss his advisory role with Sterling Solutions, where he’s supporting Ryan Cooper and Brittany Jordan on a potential growth round. Sterling is building a next-gen social platform focused on small, high-trust digital communities — intentionally moving away from algorithmic feeds in favor of design-led, curated experiences.\nChris highlighted that the founding team has strong product and technical backgrounds and is seeing promising engagement metrics from early beta cohorts. The company is exploring a capital raise and looking to partner with investors who align with their long-term product vision.\nToward the end of the meeting, Chris mentioned he’s also speaking with Shiv Rao, CEO of Abridge, about a potential capital raise to support expansion. While Abridge operates in healthcare, he noted strategic similarities to Sterling — both are product-first, trust-centric, and led by visionary founders.'
                },
                {
                    badge: '04/05/2025',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Intro Call – Cirrus Capital & Sterling Solutions',
                    description: 'Connected with Ryan Cooper, Co-Founder of Sterling Solutions, to introduce Cirrus Capital and explore potential alignment. Ryan appreciated the outreach and shared that Sterling has seen strong early traction in closed beta with highly engaged community cohorts. The platform is designed to prioritize trust, design, and intentionality in digital interactions — a clear departure from traditional engagement-maximizing social platforms.\nSterling is currently in the early stages of evaluating capital needs for its next phase of growth. Ryan mentioned that they’re planning to hire an investment banker to guide the process and are open to conversations with long-term partners aligned with their mission.\nHe was receptive to continuing the conversation and suggested staying in touch over the coming weeks as their fundraising plans take shape.'
                },
                {
                    badge: '03/29/2025',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'RE: Impressed by Sterling Solutions Cirrus Capital Intro',
                    description: 'Hi Christine,\n\nThanks for the thoughtful note appreciate you reaching out and the kind words about what we\'re building at Sterling. We\'ve been heads down scaling the platform and have seen strong early traction within our beta communities.\n\nWe\'re actually in the early stages of evaluating capital needs for our next phase of growth, and we\'re planning to bring on an investment banker to help us navigate that process.\n\nHappy to set up a time to connect it would be great to learn more about Cirrus Capital and how you approach partnerships. Let me know what works for you next week.\n\nBest,\nRyan\nCEO'
                },
                {
                    badge: '03/28/2025',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Impressed by Sterling Solutions â€“ Cirrus Capital Intro',
                    description: 'Hi Ryan,\n\nI\'ve been following Sterling Solutions and was impressed by the platform\'s emphasis on curated, high-trust digital communities. It\'s clear that the team is building something differentiated and intentional at a time when trust and design are more important than ever.\n\nAt Cirrus Capital, we back founder-led businesses redefining legacy markets through thoughtful product and user-first innovation.I\'d  welcome the chance to introduce our firm and learn more about your plans for 2025. Would you be open to a short call?\n\nBest regards,\nChristine Wilkinson\nCirrus Capital'
                }
            ]
        }

        //Campaign - Sumo Logic starts here
        else if(this.recordId=='a0pKa00000cExJdIAK') {
            this.InteractionCard = true;
            this.isPayrollBenefitsDeals = false;
            this.interactions = [
                {
                    badge: '01/25/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    //variant: 'brand',
                    title: 'Call – Gusto',
                    description: 'Meeting with Stifel discussing Bryant Business Solutions. Company evaluated but decided to decline due to limited growth potential and misaligned investment criteria. Agreed to stay close on any potential deals in the healthcare and financial services sectors that may be of interest.'
                },
                {
                    badge: '01/20/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Meeting – ADP',
                    description: 'The meeting commenced with Peter Walter painting a comprehensive picture of the target company\s market stance, underscoring its impressive CAGR of 18% over the past five years. However, attention was quickly drawn to the firm\s critical bottleneck: operational inefficiencies and high labour costs compared to its competitors. This system\s inefficiencies are not just operational but also have broader implications, contributing to a staggering employee turnover rate that eclipses industry standards by 30%. Moving to industry-wide trends, the Peter Walker illustrated through data-rich presentations how contemporaries are gaining competitive edges by adopting advanced, flexible operating models. These adaptations, as observed in case studies, have led to reductions in overhead costs by up to 25% and notable upticks in employee satisfaction metrics. An opportunity was identified by the deal team: modernizing the operational systems could offer dual advantages of cost optimization and value proposition enhancement in employee retention. The consultant concluded with a strategic call to action, suggesting that revamping the payroll and benefits systems could ultimately bolster EBITDA margins, thereby elevating the company\s market position post-acquisition. The team, now energized, brainstormed preliminary strategies, keenly aware of the potential for significant operational improvements and the ripple effect on the firm\s market valuation.'
                },
                {
                    badge: '12/26/2022',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'TriNet – On-site meeting',
                    description: 'Key Takeaways:\n • Deloitte has identified a trend in the Payroll space where clients are increasingly seeking providers that can offer end-to-end solutions rather than just specific services. This has led to some consolidation in the industry as larger providers acquire smaller ones to expand their capabilities.\n• Jane highlighted that there is significant competition in the Payroll space, particularly from providers based in India and the Philippines. These providers offer lower costs but may not have the same level of expertise as providers based in the US.\n• John asked about potential risks associated with investing in the Payroll space. Jane mentioned that one risk to consider is the potential for data breaches or security incidents. It\s important for investors to conduct thorough due diligence on the providers security protocols and data protection measures.\n• Jane also mentioned that the Payroll market is expected to continue to grow, driven by increased demand for legal services and the desire for cost savings. However, she cautioned that the market may become saturated over time, and investors should be mindful of the potential for price erosion.'
                },
                {
                    badge: '08/26/2022',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Paychex – Email',
                    description: 'Spoke to Chris. He\s recovered from a bad back which he injured while skiing. Chris mentioned he\s been talking to Danny Gross (CEO) at TLK Group. Looking like there could be a deal within the next 6 months. Chris thinks there are good synergies with other Payroll companies. Will connect again in a month'
                }
            ]
        }
        //Campaign - Sumo Logic Ends here

        else if(this.recordId=='0018c00002q9yZTAAY') {
            this.interactions = [
                {
                    badge: '09/15/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Add Note',
                    utility: 'utility:edit',
                    variant: 'brand',
                    title: 'Meeting with Cambridge',
                    description: ''
                },
                {
                    badge: '07/01/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Discuss Fund Performance',
                    description: 'Had a productive call with Margot. We discussed our possible commitment to OEP Growth Fund VII. Margot mentioned that Fund VII was going to be in line with Fund VI, which was a big market success. While they ended up raising just over a billion dollars for Fund VI, they are planning on a $2 billion raise with this new fund. The focus is likely to be emerging markets with investments in renewables, technology and healthcare.\nWe then discussed our commitment in Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they’ve finished uploading the first set of documents. Margot they they’re getting close to their allocation limits for private equity and needs to decide how much they can commit. The meeting ran over – most likely they will schedule a follow up next month'
                },
                {
                    badge: '04/24/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Co-Investment Opportunity',
                    description: 'Met with Margot, Michael and Tiffany. The agenda was to discuss the following co-investment opportunities: - Senture - Aksia - Fund IV\nWe told them that we definitely want to move ahead with Senture but are not sure about the Aksia investment. We ran out of time to discuss Fund IV and this will need to be rescheduled. Margot mentioned that they will be looking at ESG investments soon'
                },
                {
                    badge: '03/22/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Catch Up Call',
                    description: 'Had a periodic catchup call with the One Equity Partners team. The objective was two folds:\n• Discussed their two of their Portfolio companies\n• They provided an update on types of companies they’re looking for in the BPO Space\nThe team gave us an update on two of their portfolio companies.\n@ACI Worldwide is experiencing difficulties with new market entrances, not looking to sell for 2 years.\n@Ernest Health is seeing positive market response after strengthening their market offering, growth numbers have exceeded expectations. Thinking about kicking off formal sale process in 12 months, expecting to start looking for a seller within 6 months.\nWe then discussed that they’re about to close out two companies, TLK and ResultsCX, and plan to merge them. They’re already found some other interesting companies, @Fuze and @Polyzen, they think CX can be enhanced by technology automation.\nThe meeting ran over – most likely they will schedule a follow up next month'
                }
            ]
        }
        
        // BridgeWater Associates Interaction strts here
         else if(this.recordId=='0018c00002rOVKUAA4') {
            this.interactions = [
                {
                    badge: '03/12/2025',
                    icon: 'utility:date_input',
                    buttonLabel: 'Add Note',
                    utility: 'utility:edit',
                    variant: 'brand',
                    title: 'Macroeconomic Outlook',
                    description: 'Bridgewater shared views on inflationary pressures and potential Fed moves. JPM Portco team discussed alignment with portfolio strategy.'
                },
                {
                    badge: '03/18/2025',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Follow-Up: Macro Strategy',
                    description: 'Anna followed up with Daniel on supporting materials from the macro discussion.'
                },
                {
                    badge: '04/05/2025',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Quantitative Research Overvie',
                    description: 'Bridgewater showcased new machine learning models for alpha generation. JPM research team provided feedback on integration potential.'
                },
                {
                    badge: '04/07/2025',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Quant Model Documentation',
                    description: 'Sean requested further documentation and code snippets from Priya.'
                }
            ]
        } 
        // BridgeWater Associates Interaction ends here
        
        else if(this.recordId=='0013t00002gonbrAAA') {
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

        else if(this.recordId=='0018c00002rOTLNAA4') {
            this.interactions = [
                {
                    badge: '09/15/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    variant: 'brand',
                    title: 'Meeting with Cambridge',
                    description: 'Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published. Chris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year. There was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio'
                },
                {
                    badge: '06/01/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Project Review',
                    description: 'Met with Steve to go over the status of their project. Steve mentioned that they expect to share an interim report by middle of the month. He will set up time for us to review their results. The final report is likely to be provide by end of August. They have finished their initial evaluation of all the funds we had provided to them.'
                },
                {
                    badge: '04/24/2023',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:email',
                    title: 'Quarterly Catchup',
                    description: 'Met with John and Raj to discuss what they are seeing the in the Emerging Markets space. They mentioned that the overall outlook is bullish. Several managers like Vista, Catalyst and One Equity are likely to launch new funds later this year focused on emerging markets.'
                },
                {
                    badge: '02/01/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Quarterly Catchup',
                    description: 'Steve came to our office for our quarterly meeting. Cambridge is making a conscious effort to focus on emerging markets. They have been hiring some experienced personnel with a focus on Asia. Jack said that he will set up an introductory call later in the year.'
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
        else if(this.recordId=='a0F8c00000o4SAKEA2'){
            this.interactions = [
                {
                    badge: '09/15/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Meeting with Cambridge',
                    description: 'Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio'
                },
                {
                    badge: '06/08/2022',
                    icon: 'utility:call',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Due Diligence Support',
                    description: 'The purpose of the call was to discuss observations from the due diligence work that was going on. Met with the project team from Cambridge. They shared their draft document with us. Preliminary findings highlighted a couple of high risk areas with relation to geo-political issues'
                },
                {
                    badge: '05/01/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Investment Terms Review',
                    description: 'Met with Margot from OEP to discuss the investment terms. We had red-lined their standard terms and sent it over to them a few weeks back. Margot highlighted areas that they were fine with and also some where there was pushback. She said that their lawyers would be reaching out to our separately to discuss the details'
                },
                {
                    badge: '04/05/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Due Diligence Scope',
                    description: 'Had a discussion with the Cambridge project team to agree on the scope of the diligence work. We shared all the documents that had been received. Cambridge introduced their team to us, to be led by Jeff Graham.'
                }
            ]
        }
        else if(this.recordId=='a0B8c00001AZWVsEAP') {
            this.interactions = [
                {
                    badge: '09/15/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Meeting with Cambridge',
                    description: 'Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio'
                },
                {
                    badge: '06/08/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Due Diligence Support with MVision',
                    description: 'MVision provided specialized support for the due diligence phase, emphasizing on the historical returns of One Equity Partners.'
                },
                {
                    badge: '06/15/2023',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Strategic Insights by Cambridge Associates',
                    description: 'Christine and Mark collaborated with Cambridge Associates for deeper insights into One Equity Partners\' investment strategies.'
                },
                {
                    badge: '06/23/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Investment Terms Negotiation',
                    description: 'Richard had a comprehensive session with One Equity Partners\' Investor Relations to negotiate the terms of fund participation.'
                }
            ]
        }

        else if(this.recordId=='a0F8c00000o4VZYEA2') {
            this.interactions = [
                {
                    badge: '06/04/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Add Note',
                    utility: 'utility:add',
                    variant: 'brand',
                    title: 'Fund Introduction with One Equity Partners',
                    description: 'Margot and Robert met with senior partners at One Equity Partners to get an introduction to their latest fund offerings.'
                },
                {
                    badge: '06/08/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Due Diligence Support with MVision',
                    description: 'MVision provided specialized support for the due diligence phase, emphasizing on the historical returns of One Equity Partners.'
                },
                {
                    badge: '06/15/2023',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Strategic Insights by Cambridge Associates',
                    description: 'Christine and Mark collaborated with Cambridge Associates for deeper insights into One Equity Partners\' investment strategies.'
                },
                {
                    badge: '06/23/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Investment Terms Negotiation',
                    description: 'Richard had a comprehensive session with One Equity Partners\' Investor Relations to negotiate the terms of fund participation.'
                }
            ]
        }
        
        else if(this.recordId=='a0F8c00000o4SAPEA2') {
            this.interactions = [
                {
                    badge: '07/01/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Add Note',
                    utility: 'utility:add',
                    variant: 'brand',
                    title: 'Introductory Meeting on Senture Co-Investment',
                    description: 'Margot Wirth and Robert Lozano had an initial discussion with One Equity Partners to explore the potential of co-investing in Senture.'
                },
                {
                    badge: '07/05/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Senture\'s Business Model and Value Proposition',
                    description: 'Christine Wilkinson and Harry Keiley delved deeper into Senture\'s unique selling points and its place in the market.'
                },
                {
                    badge: '07/10/2023',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Due Diligence with Cambridge Associates',
                    description: 'Cambridge Associates shared their insights and findings on the due diligence conducted on Senture.'
                },
                {
                    badge: '07/16/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Investment Terms and Conditions Discussion',
                    description: 'Richard Fisher met with Harry Keiley to hash out the specific terms of the co-investment in Senture.'
                }
            ]
        }

        else if(this.recordId=='a0F8c00000o4V3eEAE') {
            this.interactions = [
                {
                    badge: '06/04/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Add Note',
                    utility: 'utility:add',
                    variant: 'brand',
                    title: 'Fund Introduction with One Equity Partners',
                    description: 'Margot and Robert met with senior partners at One Equity Partners to get an introduction to their latest fund offerings.'

                },

                {
                    badge: '06/08/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Due Diligence Support with MVision',
                    description: 'MVision provided specialized support for the due diligence phase, emphasizing on the historical returns of One Equity Partners.'
                },

                {
                    badge: '06/15/2023',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Strategic Insights by Cambridge Associates',
                    description: 'Christine and Mark collaborated with Cambridge Associates for deeper insights into One Equity Partners\' investment strategies.'
                },

                {

                    badge: '06/23/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Investment Terms Negotiation',
                    description: 'Richard had a comprehensive session with One Equity Partners\' Investor Relations to negotiate the terms of fund participation.'
                }

            ]

        }

        // For BridgeWater alpha fund I_Cloned strts here
        else if(this.recordId=='a0FKa00000KMTd7MAH') {
            this.interactions = [
                {
                    badge: '06/04/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Add Note',
                    utility: 'utility:add',
                    variant: 'brand',
                    title: 'Fund Introduction with One Equity Partners',
                    description: 'Margot and Robert met with senior partners at One Equity Partners to get an introduction to their latest fund offerings.'

                },

                {
                    badge: '06/08/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Due Diligence Support with MVision',
                    description: 'MVision provided specialized support for the due diligence phase, emphasizing on the historical returns of One Equity Partners.'
                },

                {
                    badge: '06/15/2023',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Strategic Insights by Cambridge Associates',
                    description: 'Christine and Mark collaborated with Cambridge Associates for deeper insights into One Equity Partners\' investment strategies.'
                },

                {

                    badge: '06/23/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Investment Terms Negotiation',
                    description: 'Richard had a comprehensive session with One Equity Partners\' Investor Relations to negotiate the terms of fund participation.'
                }

            ]

        }
        //  For BridgeWater alpha fund I_Cloned  ends here

        else if(this.recordId=='0038c00003M3Cy9AAF' || this.recordId=='0038c00003WH4CIAA1') {
            this.interactions = [
                {
                    badge: '06/06/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Quarterly Performance Review with Cambridge Associates',
                    description: 'Margot met with Cambridge Associates for a detailed review of the last quarter\'s performance and projections.'
                },
                {
                    badge: '06/12/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Polyzen Co-investment Meeting',
                    description: 'Margot had an introductory meeting with representatives from Polyzen to discuss co-investment opportunities.'
                },
                {
                    badge: '06/26/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'MVision\'s Due Diligence Overview',
                    description: 'Margot collaborated with MVision, focusing on due diligence processes and potential risks in the current investment landscape.'
                },
                {
                    badge: '07/10/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Senture Investment Strategy Call',
                    description: 'Margot held a strategic phone call with Senture to understand their perspective on upcoming co-investment projects.'
                }
            ]
        }

        // Adam Larson intraction strts----
        else if(this.recordId=='0038c00002tcYO9AAM') {
            this.interactions = [

                {
                    badge: '07/10/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Senture Investment Strategy Call',
                    description: 'Margot held a strategic phone call with Senture to understand their perspective on upcoming co-investment projects.'
                },
                 {
                    badge: '06/26/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'MVision\'s Due Diligence Overview',
                    description: 'Margot collaborated with MVision, focusing on due diligence processes and potential risks in the current investment landscape.'
                },

                  {
                    badge: '06/12/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Polyzen Co-investment Meeting',
                    description: 'Margot had an introductory meeting with representatives from Polyzen to discuss co-investment opportunities.'
                },
               
                {
                    badge: '06/06/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Quarterly Performance Review with Cambridge Associates',
                    description: 'Margot met with Cambridge Associates for a detailed review of the last quarter\'s performance and projections.'
                }
                
               
               
            ]
        }
        // Adam Larson Interaction ends----

        else if(this.recordId=='a0p8c000007se6OAAQ' || this.recordId=='a0p8c00000BV0rnAAD' || this.recordId=='a0p8c00000BV0buAAD' || this.recordId=='a0p8c00000B7CcYAAV' || this.recordId=='a0p8c00000CCw5NAAT') {
            this.interactions = [
                {
                    badge: '01/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Renewables Discussion with OEP',
                    description: 'Detailed conversation about the rising interest in renewables and upcoming fund strategies related to the green sector.'
                },
                {
                    badge: '01/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'MVision\'s Perspective on Renewables Funds',
                    description: 'MVision shared insights on the fundraising landscape for renewables, and potential collaborations.'
                },
                {
                    badge: '03/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'European Market Trends',
                    description: 'Understanding the major shifts in the European private equity landscape post-pandemic.'
                },
                {
                    badge: '03/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Tech Investments Update',
                    description: 'Explored the latest tech-driven opportunities and funds targeting the sector.'
                }
            ]
        }

        else if(this.recordId == 'a0p8c00000CCjX5AAL') {
            this.interactions = [
                {
                    badge: '01/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Co-Investment Opportunity with Blackstone Group',
                    description: 'During our recent meeting, the investor relations representative from Blackstone Group presented an attractive co-investment opportunity in their latest fund, focusing on technology and healthcare sectors. They highlighted past fund performances, demonstrating a consistent track record of above-market returns. The discussion also covered detailed strategies for value creation in their portfolio companies, including operational improvements and market expansion. Plans for the upcoming investment cycle were shared, emphasizing sustainable and ESG-compliant investments.'
                },
                {
                    badge: '01/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Apollo Global\'s Real Estate Co-Investment Plans',
                    description: 'Apollo Global Management’s outlined their new real estate fund\'s strategy, focusing on distressed properties in urban areas. They shared insights into the fund\'s past performance, showcasing their expertise in turning around undervalued assets for substantial gains. The presentation included case studies of recent successes and plans for leveraging Apollo\'s global network for unique investment opportunities. The conversation also touched on the importance of environmental sustainability in their redevelopment projects.'
                },
                {
                    badge: '03/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'KKR Co-Investment in Green Energy',
                    description: 'KKR\'s investor relations team presented a compelling opportunity to co-invest in their Green Energy Fund. They detailed the fund\'s strategy to invest in renewable energy projects and sustainable infrastructure, highlighting past successes in solar and wind energy investments. The presentation included an analysis of market trends and regulatory changes supporting green energy, with KKR\'s approach to mitigating risks and capitalizing on government incentives. Discussion on ESG factors was central, reflecting KKR\'s commitment to responsible investing.'
                },
                {
                    badge: '03/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Carlyle Group Infrastructure Investment Insight',
                    description: 'The Carlyle Group offered an in-depth look at their infrastructure fund, focusing on telecommunications and transportation. The investor relations contact shared the fund\'s performance history, emphasizing the strategic acquisitions and growth initiatives that have driven returns. They presented upcoming co-investment opportunities, detailing the due diligence process and the value-add strategies employed by Carlyle to enhance portfolio company performance. The discussion also included Carlyle\'s perspective on the evolving infrastructure landscape.'
                }
            ]
        }

        else if(this.recordId=='a0p8c00000CCjV5AAL') {
            this.interactions = [
                {
                    badge: '01/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Blackstone Energy Partners Meeting',
                    description: 'Today we met with John Doe, Senior Partner at Blackstone, to discuss investment opportunities in the Blackstone Energy Partners fund. John presented the funds strategy focusing on renewable energy assets, which has shown consistent growth over the past 5 years. The fund\'s commitment to sustainability and responsible investing has attracted a substantial number of institutional investors. John also reviewed the performance metrics that outpaced traditional energy investments, demonstrating the fund\'s strong risk-adjusted returns.\n\nIn the second part of the presentation, John outlined future plans for expanding the fund\'s portfolio into emerging markets. He emphasized the importance of innovation in the energy sector and how Blackstone is positioning itself to take advantage of new technologies to drive growth. The discussion concluded with a Q&A session where John addressed investors\' questions about the fund\'s long-term sustainability and impact strategy.'
                },
                {
                    badge: '01/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Apollo Global Tech Fund Insights',
                    description: 'Jane Smith from Apollo Global provided an insightful presentation on the new Apollo Tech Fund. She highlighted the fund\'s recent investments in AI and machine learning startups, which align with the fund\'s vision to support disruptive technologies. Jane presented case studies of successful portfolio companies that have already achieved significant milestones. The fund\'s proactive management team and their ability to identify high-growth potential companies were emphasized as key drivers of their success.\n\nDuring the second half of the meeting, Jane detailed the strategic partnerships that Apollo has fostered within the tech industry. These collaborations have not only provided financial returns but also positioned the fund as a thought leader in the tech investment community. She concluded the session with future outlooks, noting the fund\'s commitment to diversity and inclusion within its investment strategy.'
                },
                {
                    badge: '03/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'KKR Real Estate Portfolio Update',
                    description: 'Senior Partner Michael Johnson at KKR led today\'s discussion about the KKR Real Estate Equity fund. He reviewed the fundâ€™s strong performance in urban development projects and its future focus on sustainable building. Michael provided a detailed analysis of the market trends that have influenced the fund\'s strategy, including the shift towards mixed-use properties. The fund\'s adaptability in the face of economic changes was presented as a key element of its resilience and success.\n\nMichael also took the time to explain the fund\'s approach to risk management, particularly in the volatile real estate market. He shared success stories of properties that have seen significant value appreciation under KKR\'s stewardship. The meeting wrapped up with a discussion on the fund\'s upcoming projects and their potential to contribute to the fund\'s portfolio diversification and investor returns.'
                },
                {
                    badge: '03/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Carlyle Group Aviation Fund Outlook',
                    description: 'Investor Relations lead, Emily Clark at Carlyle Group outlined the potential of the Carlyle Aviation Partners fund. She detailed the fund\'s approach to investing in commercial aviation and its resilience during market fluctuations. Emily provided a historical perspective on the aviation industry\'s growth patterns and how the fund has capitalized on these trends. She also discussed the recent challenges faced by the sector and the strategic decisions that have enabled the fund to maintain stable performance.\n\nLooking forward, Emily presented the fund\'s investment thesis, which focuses on the anticipated rebound in global travel and the modernization of fleets. The fund\'s expertise in aviation finance was highlighted as a competitive edge, allowing it to identify and secure attractive opportunities. The meeting concluded with a forward-looking statement on the aviation sector\'s long-term prospects and the fund\'s role in shaping the future of air travel.'
                }
            ]
        }

        // else if(this.recordId=='a0p8c00000BVGeZAAX') {
        //     this.interactions = [
        //         {
        //             badge: '09/11/2023',
        //             icon: 'utility:date_input',
        //             buttonLabel: 'Edit Note',
        //             utility: 'utility:edit',
        //             title: 'Meeting with Cambridge',
        //             description: 'Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.\nChris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.\nThere was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio'
        //         },
        //         {
        //             badge: '06/24/2023',
        //             icon: 'utility:date_input',
        //             buttonLabel: 'Edit Note',
        //             utility: 'utility:edit',
        //             title: 'Discuss Market Trends',
        //             description: 'Met with John and Raj to discuss what they are seeing the in the Emerging Markets space. They mentioned that the overall outlook is bullish. Several managers like Vista, Catalyst and One Equity are likely to launch new funds later this year focused on emerging markets.'
        //         },
        //         {
        //             badge: '11/08/2022',
        //             icon: 'utility:date_input',
        //             buttonLabel: 'Edit Note',
        //             utility: 'utility:edit',
        //             title: 'Performance Review',
        //             description: 'Meeting with OEP to discuss the performance of their portfolio. They are seeing mixed returns so far as the economy struggles to come out of the pandemic. We had a side bar on how some of the other funds like Vista seem to be doing much better'
        //         },
        //         {
        //             badge: '05/01/2023',
        //             icon: 'utility:date_input',
        //             buttonLabel: 'Edit Note',
        //             utility: 'utility:edit',
        //             title: 'Quarterly Catchup',
        //             description: 'Jack and Liz came to our office for our quarterly meeting. Vista is making a conscious effort to focus on emerging markets. They have been hiring some experienced personnel with a focus on Asia. Jack said that he will set up an introductory call later in the year.'
        //         }
        //     ]
        // }

        else if(this.recordId=='a0p8c00000CCjV4AAL') {
            this.interactions = [
                {
                    badge: '09/11/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Investment Opportunity in Blackstone Credit Fund',
                    description: 'Blackstone Group\'s Senior Partner, Investor Relations, we delved into the intricacies of investing in their flagship debt fund, Blackstone Credit Fund. The presentation commenced with an insightful overview of the fund\'s strategic approach to debt investment, highlighting its focus on delivering consistent returns while mitigating risk through diversified portfolios. The fund manager provided a comprehensive review of past performance, showcasing a track record of resilience and outperformance across various market cycles. Furthermore, the discussion touched upon the upcoming investment strategies aimed at capitalizing on current market dynamics to uncover value-driven opportunities. The meeting concluded with a Q&A session, allowing us to probe deeper into the fund\'s operational modalities and investment philosophy.'
                },
                {
                    badge: '06/24/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Investment Opportunity in Apollo Debt Solutions',
                    description: 'Apollo Global\'s Senior Partner, Investor Relations, we delved into the intricacies of investing in their flagship debt fund, Apollo Debt Solutions. The presentation commenced with an insightful overview of the fund\'s strategic approach to debt investment, highlighting its focus on delivering consistent returns while mitigating risk through diversified portfolios. The fund manager provided a comprehensive review of past performance, showcasing a track record of resilience and outperformance across various market cycles. Furthermore, the discussion touched upon the upcoming investment strategies aimed at capitalizing on current market dynamics to uncover value-driven opportunities. The meeting concluded with a Q&A session, allowing us to probe deeper into the fund\'s operational modalities and investment philosophy.'
                },
                {
                    badge: '11/08/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Investment Opportunity in KKR Credit Opportunities',
                    description: 'KKR\'s Senior Partner, Investor Relations, we delved into the intricacies of investing in their flagship debt fund, KKR Credit Opportunities. The presentation commenced with an insightful overview of the fund\'s strategic approach to debt investment, highlighting its focus on delivering consistent returns while mitigating risk through diversified portfolios. The fund manager provided a comprehensive review of past performance, showcasing a track record of resilience and outperformance across various market cycles. Furthermore, the discussion touched upon the upcoming investment strategies aimed at capitalizing on current market dynamics to uncover value-driven opportunities. The meeting concluded with a Q&A session, allowing us to probe deeper into the fund\'s operational modalities and investment philosophy.'
                },
                {
                    badge: '05/01/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Investment Opportunity in Carlyle Global Credit',
                    description: 'Recent meeting with Carlyle Group\'s Senior Partner, Investor Relations, we delved into the intricacies of investing in their flagship debt fund, Carlyle Global Credit. The presentation commenced with an insightful overview of the fund\'s strategic approach to debt investment, highlighting its focus on delivering consistent returns while mitigating risk through diversified portfolios. The fund manager provided a comprehensive review of past performance, showcasing a track record of resilience and outperformance across various market cycles. Furthermore, the discussion touched upon the upcoming investment strategies aimed at capitalizing on current market dynamics to uncover value-driven opportunities. The meeting concluded with a Q&A session, allowing us to probe deeper into the fund\'s operational modalities and investment philosophy.'
                }
            ]
        }

        
        else if(this.recordId=='a0p8c00000BufaWAAR') {
            this.interactions = [
                {
                    badge: '09/11/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Meeting with OEP Global',
                    description: 'Met with Margot and Alice from OEP to discuss their upcoming OEP Growth VII Fund. The primary focus for the fund is to focus on investing in south-east asia and latam. This is part of their strategy to diversify into emerging markets. They have been expanding their team and recently opened offices in Singapore and Caracas'
                },
                {
                    badge: '06/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Discussion on Renewables Funds',
                    description: 'MVision shared insights on the fundraising landscape for renewables, and potential collaborations. There is increased interest within GPs for investments in latam and other emerging markets. The recent decade has seen a lot of new startups focused on green technology'
                },
                {
                    badge: '04/22/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Tech Investments Update',
                    description: 'Explored the latest tech-driven opportunities and funds targeting the sector. Silver Lake and Vista Equity are both expanding their investments in technology. They are creating core platforms as well as add-on investments to their portfolio. The scope if global but there are lost of attractive deals in the emerging markets regions'
                },
                {
                    badge: '01/05/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Growth Potential in LATAM',
                    description: 'Met with Mercer to discuss growth sectors in Latin America and potential funds focusing on the region. According to Mercer, there are lots of managers planning to launch new funds in 2024 focused on the Latam region. A big reason for this push is the emergence of many startups in the past decade that have now reached stability. Bain, Vista, Silver Lake, OEP are some of the managers who are looking to expand'
                }
            ]
        }

        else if(this.recordId=='a0p8c000007sgM2AAI') {
            this.interactions = [
                {
                    badge: '09/02/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Renewables Focus Discussion',
                    description: 'Had an insightful conversation with Jessica Smith and David Reynolds from Mercer. They emphasized the ongoing transition and focus towards renewables within the investment community. Many General Partners (GPs) such as One Equity Partners, Advent International, Warburg Pincus, Vista Equity Partners, Bain Capital, Silver Lake, Apax Partners, and several others are actively launching or showcasing interest in renewables funds. Mercer indicated a pronounced uptick in this arena and highlighted that they are in active collaboration with several Limited Partners (LPs) to navigate these emerging opportunities.'
                },
                {
                    badge: '01/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'MVision\'s Perspective on Renewables Funds',
                    description: 'MVision shared insights on the fundraising landscape for renewables, and potential collaborations.'
                },
                {
                    badge: '03/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'European Market Trends',
                    description: 'Understanding the major shifts in the European private equity landscape post-pandemic.'
                },
                {
                    badge: '03/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Tech Investments Update',
                    description: 'Explored the latest tech-driven opportunities and funds targeting the sector.'
                }
            ]
        }


        else if(this.recordId=='a0p8c000007rmmsAAA') {
            this.interactions = [
                {
                    badge: '09/02/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Renewables Focus Discussion',
                    description: 'Had an insightful conversation with Jessica Smith and David Reynolds from Mercer. They emphasized the ongoing transition and focus towards renewables within the investment community. Many General Partners (GPs) such as One Equity Partners, Advent International, Warburg Pincus, Vista Equity Partners, Bain Capital, Silver Lake, Apax Partners, and several others are actively launching or showcasing interest in renewables funds. Mercer indicated a pronounced uptick in this arena and highlighted that they are in active collaboration with several Limited Partners (LPs) to navigate these emerging opportunities.'
                },
                {
                    badge: '01/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'MVision\'s Perspective on Renewables Funds',
                    description: 'MVision shared insights on the fundraising landscape for renewables, and potential collaborations.'
                },
                {
                    badge: '03/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'European Market Trends',
                    description: 'Understanding the major shifts in the European private equity landscape post-pandemic.'
                },
                {
                    badge: '03/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Tech Investments Update',
                    description: 'Explored the latest tech-driven opportunities and funds targeting the sector.'
                }
            ]
        }

        else if(this.recordId=='0018c00002rOSRTAA4') {
            this.interactions = [
                {
                    badge: '09/15/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Meeting with Cambridge',
                    description: 'Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.Chris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.There was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio'
                },
                {
                    badge: '07/01/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Performance Review',
                    description: 'Met with Jack and Liz to go over their fund performance. They have been aggressively acquiring companies for the first half of this year. Jack mentioned that there are some good deals in the pipeline that they are very optimistic about. Some of these are distressed assets, struggling through the pandemic, but have strong core fundamentals.'
                },
                {
                    badge: '06/24/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Discuss Market Trends',
                    description: 'Met with John and Raj to discuss what they are seeing the in the Emerging Markets space. They mentioned that the overall outlook is bullish. Several managers like Vista, Catalyst and One Equity are likely to launch new funds later this year focused on emerging markets.'
                },
                {
                    badge: '05/01/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Quarterly Catchup',
                    description: 'Jack and Liz came to our office for our quarterly meeting. Vista is making a conscious effort to focus on emerging markets. They have been hiring some experienced personnel with a focus on Asia. Jack said that he will set up an introductory call later in the year.'
                }
            ]
        }
        else if(this.recordId=='0018c00002rOXsnAAG') {
            this.interactions = [
                {
                    badge: '09/15/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Catchup with Calstrs',
                    description: 'Met with Chris and team from Cambridge Associates. The agenda was to discuss their market observations and a report that they had recently published.Chris mentioned that investors are increasingly looking to expand their alternative assets portfolio as the economy is rebounding from a couple of years of the global pandemic. Managers have already started to react from that perspective now. Vista Equity is launching their Buyout III fund this year targeting the emerging markets. Similarly, One Equity is in the process of coming to the market with their OEP Growth Fund VII. Cambridge anticipates several more managers to launch funds later this year.There was a brief discussion about Catalyst Partners due to the recent news about Brillio. Chris said that they expect Catalyst to offload Brillio from their portfolio sometime this year. Their current fund is not doing that well and there is some concern about the team due to recent turnover of key personnel. It is likely that Polyzen may also be sold along with Brillio'
                },
                {
                    badge: '03/01/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Conference Meet',
                    description: 'Attended the annual New York Technology Investments conference last week. There were over a hundred institutional investors in attendance including several pension funds. Had a chance to connect with several of our peers including Steve Harvey from Calstrs, and Monica Wellhome from TIAA. We talked about setting up an informal quarterly meeting to exchange ideas, trends, feedback etc.'
                },
                {
                    badge: '02/24/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Calstrs Catchup',
                    description: 'Met with John and Steve to discuss what they are seeing the in the Emerging Markets space. They mentioned that the overall outlook is bullish. Several managers like Vista, Catalyst and One Equity are likely to launch new funds later this year focused on emerging markets.'
                },
                {
                    badge: '05/11/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Touchbase',
                    description: 'Had a call with Steve for our quarterly touchbase. It was a short conversation. Steve mentioned that they are looking to expand in Asia and wanted to know if we could introduce them to any advisors there. I mentioned that I’ll check internally and get back to him'
                }
            ]
        }

        else if(this.recordId=='a0p8c00000BnQ2LAAVNot') { //This id changed 06-10-2023
            this.interactions = [
                {
                    badge: '09/15/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Introduction: Jason <> Chris',
                    description: 'Met with Chris from Brillio. He is a tech entrepreneur and an industry veteran. He founded Brillio in 2005 and has been its CEO for the past 5 years. A good candidate for our OTC conference and someone we need to be in periodic communication with.'
                },
                {
                    badge: '08/01/2023',
                    icon: 'utility:call',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Follow Up Discussion with Steve',
                    description: 'Catch up call with Steve. Steve mentioned that they are looking for international expansion next year. I told him about the Emerging Markets Conference that we had sponsored. I also told him to contact me once their plans are firmed up so I could provided the appropriate introductions'
                },
                {
                    badge: '06/24/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Emerging Markets Conference',
                    description: 'Met with John and Raj at the Emerging Markets conference. They mentioned that the overall outlook is bullish. Several managers like Vista, Catalyst and One Equity are likely to launch new funds later this year focused on emerging markets.'
                },
                {
                    badge: '06/01/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Margaret <> Jason Catch-Up',
                    description: 'Had a call with Margaret as a follow up to our earlier conversation. Erin had introduced the two of us earlier this year. She was looking for advice and opinion on AI – they are considering whether to invest in AI technology (most likely through an acquisition)'
                }
            ]
        }

        else if(this.recordId=='a0p8c00000BnT8oAAF') {
            this.interactions = [
                {
                    badge: '03/08/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'RAAY Global Investment Update',
                    description: 'Lunch with Sadhak and Majet. They indicated that they’re looking to expand their investment in Consumer goods in the South Asian market. They will be a good candidate for our upcoming Mid Market fund. We agreed to follow up in a couple of months with more details of our fund'
                },
                {
                    badge: '03/08/2023',
                    icon: 'utility:call',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Catchup and Investment Discussion',
                    description: 'Zoom call with Reid. Started of with some general catchup and then transitioned to new investments. Reid said that they have a larger allocation for alternative assets for this year. In addition they are also interested in direct investment opportunities'
                },
                {
                    badge: '03/08/2023',
                    icon: 'utility:call',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Quarterly catchup with Calstrs',
                    description: 'Sonali and I met with Margot and Tiffany at their office in Mumbai. This was the first in-person meeting with them (previous discussions had been over Zoom). Margot mentioned that their allocation to Private Equity investments will be increased to $200 million and they are looking to commit to most of that amount this year'
                },
                {
                    badge: '11/08/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Premji Invest / Cirrus Introductory Call',
                    description: 'Had a good introductory call with Jerome, our main point of contact at Premji Invest. We gave a background about our firm, our investment philosophy, fund performance and some of the funds we have launched specifically for the India market. Jerome mentioned that while they had primarily been focused on co-investments in the past, they are now actively looking to invest into private equity funds'
                }
            ]
        }

        else if(this.recordId=='a0F8c00000jfUxmEAE' || this.recordId == 'a0FKa00000EqhWkMAJ' || this.recordId == 'a0FKa00000L57XfMAJ') {
            this.interactions = [
                {
                    badge: '02/01/2023',
                    icon: 'utility:task',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Call Peter Walter',
                    description: ''
                },
                {
                    badge: '08/05/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Intelligence Briefing on Prospective Deal within the Payroll and Benefits IndustryCatchup and Investment Discussion',
                    description: 'In a strategic shift, the meeting opened with Peter Walter presenting fresh intelligence on a burgeoning opportunity within the payroll and benefits industry itself. "Senture is not just a player; it\'s a game-changer," Peter began, capturing the team\'s interest. He delved into how this enterprise is leveraging AI-driven analytics to revolutionize payroll processing and benefits allocation, setting new industry benchmarks. The innovation wasn\'t just in technology but also in their business model, offering modular solutions adaptable to businesses of varying scales, a flexibility yet unseen by competitors. The deal team leaned in, intrigued by the prospect of investing in a domain they understood, but which was being transformed as they watched.\nPeter then shared critical market analysis, revealing that while the global payroll and benefits industry is expected to grow exponentially, companies harnessing artificial intelligence and data analytics remain the minority, creating a window for significant market capture. Moreover, he disclosed recent chatter about potential regulatory changes favoring transparent and tech-forward payroll systems, information not yet public but verified by his reliable sources. This company, with its cutting-edge approach, not only stands to benefit from these shifts but could also define industry standards moving forward. Energized by the insider insights and the company\'s strategic positioning, the deal team began outlining due diligence parameters, focusing on technological prowess, scalability, and potential market share, fully aware that this deal could set them at the forefront of an industry-wide evolution.'
                },
                {
                    badge: '08/05/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Terry Shaw <> Cirrus Capital',
                    description: 'In a recent briefing with Terry Shaw from The Planet Group, he presented groundbreaking intelligence on "Project Screens" within the payroll and benefits sector.\n\nUnlike Peter Walter\'s focus on AI-driven analytics, Terry shifted our attention towards the integration of blockchain technology in ensuring tamper-proof transaction records and benefits allocation. He elaborated on how the industry is pushing the boundaries by using decentralized ledgers to ensure transparency and security in payroll processing. Furthermore, he highlighted the immense potential for cost-saving, reducing fraudulent claims, and ensuring real-time benefits allocation.\n\nTerry emphasized that this decentralized approach is not just a technological shift but is also likely to change the regulatory landscape and company-client trust dynamics. He concluded by mentioning that while the initial adoption curve might be slow due to the novelty of the technology, early adopters and investors could be poised for a significant advantage in the market.'
                },                
                {
                    badge: '07/20/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Management Meeting',
                    description: 'Management Meeting Key takeaways: On-site management meeting Strong financials and market growth New product and services launching in the next two quarters Management team has strong experience in the space Peter was impressed with their technology stack and has ideas how it could expand to enhance Customer experience'
                },
                /*{
                    badge: '06/16/2022',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Project Screens – CIM & Process document',
                    description: 'From: Nicholas Sbrocchi To: Christine Wilkinson\nCC: Todd Noffke\nSubject: Project Screens – CIM & Process document\nHi Christine,\n\nThank you for executing the NDA.\n\nPlease find attached the Confidential Information Memorandum (CIM) and Process Letter, which provides a detailed overview of the opportunity and sets out timing and next steps for the sale.\n\nYou will note that the due date for Non-Binding Indicative Offers is 15th July 2022.\nBest,\nNicholas Sbrocchi'
                }*/
            ]
        }

        else if(this.recordId=='a0F8c00000ldVWcEAM') {
            this.interactions = [
                {
                    badge: '02/01/2023',
                    icon: 'utility:task',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Discussion on LP Stakes',
                    description: 'In our conversation with Evercore, we explored the possibility of acquiring LP positions from Allianz in Vista Equity Partners mature funds. Vistas Funds VI and VII were discussed in detail, highlighting their historical focus on enterprise software companies. The funds have shown consistent performance, with distributions remaining strong despite the current market environment. Vista remaining fund life extends approximately 3-4 years, and the GP continues to focus on strategic exits and value creation in its portfolio companies.\nEvercore pointed out that Allianz, as a long-term investor, may be looking to rebalance its exposure in light of liquidity needs. While pricing was not explicitly mentioned, we are likely looking at a slight premium given the funds maturity and performance. Next steps include further engagement with Vista to discuss any near-term exits and assess how distributions may impact LP stake valuation.'
                },
                {
                    badge: '08/05/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Discussion on LP Deal',
                    description: 'The meeting focused on the LP stake held by Allianz in One Equity Partners Fund V. Evercore provided insights into the funds strategy, particularly its focus on middle-market companies in the healthcare and industrial sectors. Fund V has approximately 2-3 years left in its life, with ongoing operational improvements and several upcoming exits expected. Allianz’s position remains strong, though liquidity needs may prompt a secondary sale. We will need to assess whether the projected distributions align with Holyport’s target returns and pricing objectives.'
                },
                {
                    badge: '08/05/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'LP Sale in Fund VIII',
                    description: 'Our conversation centered on Blackstone’s Fund VIII, which has performed well in the real estate and private equity sectors. Allianz is considering selling its position as part of a broader portfolio rebalance. The fund has 4-5 years remaining in its term, with several large portfolio companies expected to go public within the next 18-24 months. Evercore recommended further diligence into Blackstone’s plans for these exits and how they may impact future distributions and pricing.'
                },                
                {
                    badge: '07/20/2022',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Follow-Up on LP Stake Valuation',
                    description: 'In our follow-up with Evercore, we focused on pricing expectations for the LP stake in Vista Equity Partners. Given the continued strong performance and recent distributions, we are likely looking at a competitive bid from several secondary buyers. The remaining fund life is 3 years, with several strategic exits planned in the next 12 months. Pricing will depend heavily on near-term exits and whether Allianz is willing to sell at a discount to ensure liquidity.'
                }
            ]
        }

        else if(this.recordId=='a0p8c00000Bd96ZAAR') {
            this.interactions = [
                {
                    badge: '09/01/2024',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Therapeutic focus areas',
                    description: 'Purespring consulted with Navigant to ensure regulatory compliance for our acquisitions, a key aspect as we grow.'
                },
                {
                    badge: '05/22/2024',
                    icon: 'utility:call',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Competitive landscape overview',
                    description: 'Engaging with MeiraGTx, Purespring sees potential in aligning our efforts toward genetic disease treatments.'
                },
                {
                    badge: '04/02/2024',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Portfolio assessment',
                    description: 'Purespring consulted with Hogan Lovells to ensure regulatory compliance for our acquisitions, a key aspect as we grow.'
                },                
                {
                    badge: '07/05/2024',
                    icon: 'utility:call',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Market expansion insights',
                    description: 'Engaging with Akouos, Purespring sees potential in aligning our efforts toward genetic disease treatments.'
                }
            ]
        }

        else if(this.recordId=='a0p8c00000Bd96UAAR') {
            this.interactions = [
                {
                    badge: '10/06/2024',
                    icon: 'utility:date_input',
                    buttonLabel: 'Add Note',
                    variant: 'brand',
                    utility: 'utility:add',
                    title: 'Exploring synergies with key digital health players',
                    description: ''
                },
                {
                    badge: '10/14/2024',
                    icon: 'utility:date_input',
                    buttonLabel: 'Add Note',
                    variant: 'brand',
                    utility: 'utility:add',
                    title: 'Gene therapy alignment discussion',
                    description: ''
                },
                {
                    badge: '09/02/2024',
                    icon: 'utility:date_input',
                    buttonLabel: 'Add Note',
                    variant: 'brand',
                    utility: 'utility:add',
                    title: 'Market expansion opportunities in healthtech',
                    description: ''
                },                
                {
                    badge: '07/27/2024',
                    icon: 'utility:date_input',
                    buttonLabel: 'Add Note',
                    variant: 'brand',
                    utility: 'utility:add',
                    title: 'Evaluating AI-driven diagnostics in biotech',
                    description: ''
                }
            ]
        }

        else if(this.recordId=='a0p8c00000Bd96VAAR') {
            this.interactions = [
                {
                    badge: '01/04/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Updates from Chris Powers',
                    description: 'The team engaged in detailed discussions on digital health, focusing on synergy opportunities across several key players, including Akouos, GenSight Biologics, @Orchard Therapeutics, and @Freeline Therapeutics.\nOpportunities were identified for collaboration on data-driven healthcare solutions and patient-centric approaches, particularly in the areas of remote patient monitoring and advanced diagnostics.\nEach company’s unique platform was evaluated for alignment with Purespring\'s strategy to enhance genetic therapies targeting rare diseases. The discussions underscored potential for deeper partnerships, with each firm bringing a complementary technology focus that could advance joint therapeutic goals.'
                },
                {
                    badge: '01/30/2023',
                    icon: 'utility:call',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Jefferies Update',
                    description: 'The gene therapy alignment meeting reviewed potential for joint development. Insights on overlapping research areas and complementary capabilities were discussed to advance therapeutic options for genetic diseases.'
                },
                {
                    badge: '03/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Lisa Update',
                    description: 'Expansion strategies for healthtech were discussed with a focus on regulatory landscapes and market entry in Europe. This session emphasized partnerships with local healthcare providers to ensure smoother integration.'
                },                
                {
                    badge: '03/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Meeting with Houlihan Lokey regarding potential merger',
                    description: 'Evaluated AI-driven diagnostics, assessing potential collaborations in predictive health analytics. The meeting underscored the need for high integration with existing clinical data platforms.'
                }
            ]
        }

        else if(this.recordId=='a0p8c00000Bd96eAAB') {
            this.interactions = [
                {
                    badge: '01/04/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Updates from Chris Powers',
                    description: 'The team engaged in detailed discussions on digital health, focusing on synergy opportunities across several key players, including Akouos, GenSight Biologics, @Orchard Therapeutics, and @Freeline Therapeutics.\nOpportunities were identified for collaboration on data-driven healthcare solutions and patient-centric approaches, particularly in the areas of remote patient monitoring and advanced diagnostics.\nEach company’s unique platform was evaluated for alignment with Purespring\'s strategy to enhance genetic therapies targeting rare diseases. The discussions underscored potential for deeper partnerships, with each firm bringing a complementary technology focus that could advance joint therapeutic goals.'
                },
                {
                    badge: '01/30/2023',
                    icon: 'utility:call',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Jefferies Update',
                    description: 'The gene therapy alignment meeting reviewed potential for joint development. Insights on overlapping research areas and complementary capabilities were discussed to advance therapeutic options for genetic diseases.'
                },
                {
                    badge: '03/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Lisa Update',
                    description: 'Expansion strategies for healthtech were discussed with a focus on regulatory landscapes and market entry in Europe. This session emphasized partnerships with local healthcare providers to ensure smoother integration.'
                },                
                {
                    badge: '03/30/2023',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Meeting with Houlihan Lokey regarding potential merger',
                    description: 'Evaluated AI-driven diagnostics, assessing potential collaborations in predictive health analytics. The meeting underscored the need for high integration with existing clinical data platforms.'
                }
            ]
        }

        else if(this.recordId=='0018c00002rOVLBAA4') {
            this.interactions = [
                {
                    badge: '01/15/2025',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Strategy Collaboration with JPM',
                    description: 'Met with Jonathan Carter and Sophia Bennett from Citadel to discuss potential co-investment strategies for 2025. Citadel outlined its focus on AI-driven investments in healthcare and renewable energy. JPM shared insights from LPs seeking exposure to these sectors. A follow-up session was planned to align on key opportunities.'
                },
                {
                    badge: '01/10/2025',
                    icon: 'utility:call',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'ESG Investment Opportunities',
                    description: 'Held a call with Sophia Bennett from Citadel to explore LP interest in ESG-focused hedge funds. Sophia highlighted Citadel’s recent allocations to emerging markets, focusing on renewable energy projects. JPM committed to introducing Citadel to ESG-aligned LPs.'
                },
                {
                    badge: '01/05/2025',
                    icon: 'utility:email',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Follow-Up: 2024 Performance Summary',
                    description: 'From: Robert Jones (JPM)To: Jonathan Carter (Citadel)Subject: Follow-Up: 2024 Performance SummaryHi Jonathan,Thank you for sharing Citadel’s 2024 performance highlights. Your 12% ROI is impressive, particularly in AI and healthcare sectors. Let’s connect next week to discuss how we can position Citadel for LPs seeking exposure to high-growth funds.Best regards,Robert'
                },                
                {
                    badge: '12/20/2024',
                    icon: 'utility:date_input',
                    buttonLabel: 'Edit Note',
                    utility: 'utility:edit',
                    title: 'Market Volatility Insights',
                    description: 'Convened a meeting with Sophia Bennett and JPM’s strategy team to discuss macroeconomic trends and Citadel’s investment approach in 2025. Citadel shared proprietary research on sector-specific risks, which JPM plans to leverage for LP advisory reports.'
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