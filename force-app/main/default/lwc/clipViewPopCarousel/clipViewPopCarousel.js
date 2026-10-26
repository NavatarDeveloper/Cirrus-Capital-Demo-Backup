import { LightningElement, track, api } from 'lwc';

export default class ClipViewPopCarousel extends LightningElement {
    @api recordId;
    @track isModalOpenview = false;
    @track mySlideV
    @track filesDisplay = false;
    i = 0;

    firstSlide = false;
    secoundSlide = false;
    thirdSlide = false;
    forthSlide = false;
    fifthSlide = false;
    currentSlide = 0;

    setCurrentSlide(slideNumber){
        this.currentSlide=slideNumber;
        this.firstSlide = false;
        this.secoundSlide = false;
        this.thirdSlide = false;
        this.forthSlide = false;
        this.fifthSlide = false;
        if(slideNumber==1){
            this.firstSlide = true;
        }
        if(slideNumber==2){
            this.secoundSlide = true;
        }
        if(slideNumber==3){
            this.thirdSlide = true;
        }
        if(slideNumber==4){
            this.forthSlide = true;
        }
        if(slideNumber==5){
            this.fifthSlide = true;
        }
        const items= this.template.querySelectorAll('.slds-carousel__panel');
        if(items.length == slideNumber){
            this.getdisabled = true;
        }
        if(1 == slideNumber){
            this.prevdisableButton = true;
        }
        if(5 == slideNumber){
            this.getdisabled = true; 
        }
    }


     @api
     openModel_clip(slideNumber){
        this.setCurrentSlide(slideNumber);
        this.i=slideNumber;
        this.isModalOpenview = true;
        // if(this.recordId=='a0p8c000007rmmsAAA') { 
        //     this.headingTextSlide1='Challenges in the renewables industry';
        //     this.summaryText1 = 'The renewables industry, which includes solar, wind, hydro, geothermal, and biomass energy, is facing several challenges that are hindering its growth and development.';
        //     this.descriptionTextSlide1='1. Cost: While the cost of renewable energy technologies has decreased significantly over the years, it still remains a challenge for the industry to compete with conventional energy sources like coal and natural gas. This is especially true for large-scale renewable energy projects.\n\n2. Intermittency: Renewable energy sources like wind and solar are intermittent, meaning they can only generate electricity when the wind is blowing or the sun is shining. This makes it difficult to rely solely on renewable energy sources for electricity.\n\n3. Storage: Energy storage technologies like batteries are still expensive and not yet efficient enough to store large amounts of renewable energy for long periods of time. This limits the ability of renewables to provide electricity during periods of high demand or when the wind isn\'t blowing or the sun isn\'t shining.\n\n4. Grid infrastructure: The existing electricity grid infrastructure was not designed to accommodate large amounts of intermittent renewable energy sources. Upgrades to the grid are needed to accommodate the integration of renewable energy sources into the grid.\n\n5. Policy and regulatory barriers: Policy and regulatory barriers can create obstacles for the development and deployment of renewable energy technologies. This includes policies that favor conventional energy sources over renewables, as well as regulations that make it difficult for renewable energy projects to obtain financing or permits.\n\n6. Public perception: Finally, there are still some misconceptions and negative perceptions about renewable energy technologies among the public. This can create resistance to the development of renewable energy projects in certain communities';
        //     this.pillsSlide1 = [
        //         {
        //             id: '1',
        //             pillsIcon: 'custom:custom20',
        //             pillsLabel: "ESG – Energy",
        //         },
        //         {
        //             id: '2',
        //             pillsIcon: 'standard:user',
        //             pillsLabel: "Christine Wilkinson",
        //         },
        //         {
        //             id: '3',
        //             pillsIcon: 'standard:user',
        //             pillsLabel: "Robert Lozano",
        //         },
        //         {
        //             id: '4',
        //             pillsIcon: 'standard:user',
        //             pillsLabel: "Michele Chandler",
        //         }
        //     ]
        //     this.dateSlide1='03/30/2023';
        //     //this.assignedto='Robert Lozano';
        //     this.iconNameSlide1='Clip';

        //     this.headingTextSlide2='Meeting Prep Research for CleanChoice CEO';
        //     this.summaryText2='Collated intelligence about hydro from past meeting intel with Rick Rozman, John Harper and KPMG';
        //     this.descriptionTextSlide2='From the meeting with Rick Rozman:\n\nLong-sizzling interest in green hydrogen ignited with the IRA’s enactment in August 2022. The law’s $3 per kilogram tax credit for eligible “clean” hydrogen could make it price-competitive with higher carbon “gray” hydrogen in much of the country. While challenges such as lack of infrastructure still make hydrogen uneconomic for some uses, new IRA-driven economics could open avenues for renewable energy developers and producers to benefit in 2023.\n\nFrom our Cyber expert, John Harper:\n\nOne sign that the renewable energy industry is maturing is that it’s increasingly the target of cyberattacks. Cyber threats are expected to rise in 2023 and beyond as the clean energy transition progresses, focusing on both utility-scale and distributed renewable energy resources. Utilities and renewable developers are also expected to continue staffing up cybersecurity departments amid a growing gap in qualified cybersecurity talent.\n\nFrom KPMG:\n\nBy mid-2022, the US offshore wind project development pipeline had grown to more than 40 gigawatts (GW) of potential generating capacity across 12 states. Currently, just 42 megawatts (MW) of capacity is operational, about 1 GW is under construction, and almost 19 GW is in the permitting phase. A further 20 GW is in the siting and planning phases and will likely take many more years to develop. So, the next few years could be critical for addressing challenges to unlock that growth.';
        //     this.pillsSlide2 = [
        //         {
        //             id: '1',
        //             pillsIcon: 'custom:custom20',
        //             pillsLabel: "ESG – Energy",
        //         },
        //         {
        //             id: '2',
        //             pillsIcon: 'standard:user',
        //             pillsLabel: "Christine Wilkinson",
        //         },
        //         {
        //             id: '3',
        //             pillsIcon: 'standard:user',
        //             pillsLabel: "Robert Lozano",
        //         },
        //         {
        //             id: '4',
        //             pillsIcon: 'standard:user',
        //             pillsLabel: "Michele Chandler",
        //         }
        //     ]
        //     this.dateSlide2='02/10/2023';
        //     this.iconNameSlide2='Clip';

        //     this.headingTextSlide3='Asia Pacific Petroleum Conference 2022, Singapore';
        //     this.summaryText3='Collated intelligence about hydro from past meeting intel with Rick Rozman, John Harper and KPMG';
        //     this.descriptionTextSlide3='Saudi Aramco raised its multi-billion dollar investment in China by finalizing and upgrading a planned joint venture in northeast China and acquiring an expanded stake in a privately controlled petrochemical group. Aramco agreed to acquire a 10% stake in privately controlled Rongsheng Petrochemical Co Ltd for about $3.6 billion.\n\nFrom Deloitte report:\n\nBy practicing capital discipline and focusing on cash flow generation and payout, the global upstream industry is projected to generate its highest-ever free cash flows of $1.4 trillion by the end of 2022 (at an assumed annual Brent oil price of $106 per barrel). Now all eyes are on upstream companies to see if they will continue to prioritize shareholder payouts or increase their hydrocarbon reinvestment rate, driven by the urgency to provide affordable energy to the world.\n\nSupportive policies, in combination with higher O&G cash flows in 2022, have enabled O&G companies to increase investment in clean energy. While this investment is expected to continue increasing, several factors could influence the pace of investment or shift the clean energy focus over the next 12 months.';
        //     this.pillsSlide3 = [
        //         {
        //             id: '1',
        //             pillsIcon: 'custom:custom20',
        //             pillsLabel: "ESG – Energy",
        //         },
        //         {
        //             id: '2',
        //             pillsIcon: 'standard:user',
        //             pillsLabel: "Christine Wilkinson",
        //         },
        //         {
        //             id: '3',
        //             pillsIcon: 'standard:user',
        //             pillsLabel: "Robert Lozano",
        //         },
        //         {
        //             id: '4',
        //             pillsIcon: 'standard:user',
        //             pillsLabel: "Michele Chandler",
        //         }
        //     ]
        //     this.dateSlide3='11/15/2022';
        //     this.iconNameSlide3='Clip';

        //     this.headingTextSlide4='Summary of Key Conversations with Investment Banks';
        //     this.summaryText4='Sector intel from various Investment banks';
        //     this.descriptionTextSlide4='Houlihan Lokey – Jonathan talked to them last week, he is taking point on two opportunities they are working on. \n\n Mizuho – No one in our team seems to have talked to them in 12 months. Who should be covering? \n\nRaymond James – We have a meeting coming up with them next month. Team researching items for the meeting \n\nStephens – We have a lot going on with them that we need to coordinate. Rick, Scott, and Lisa and engaged with different bankers. Will consolidate notes from all conversations.';
        //     this.pillsSlide4 = [
        //         {
        //             id: '1',
        //             pillsIcon: 'custom:custom20',
        //             pillsLabel: "ESG – Energy",
        //         },
        //         {
        //             id: '2',
        //             pillsIcon: 'standard:user',
        //             pillsLabel: "Christine Wilkinson",
        //         },
        //         {
        //             id: '3',
        //             pillsIcon: 'standard:user',
        //             pillsLabel: "Michele Chandler",
        //         },
        //         {
        //             id: '4',
        //             pillsIcon: 'standard:account',
        //             pillsLabel: "Houlihan Lokey",
        //         },
        //         {
        //             id: '5',
        //             pillsIcon: 'standard:account',
        //             pillsLabel: "Raymond James",
        //         },
        //         {
        //             id: '6',
        //             pillsIcon: 'standard:user',
        //             pillsLabel: "Stephens",
        //         },
        //         {
        //             id: '7',
        //             pillsIcon: 'standard:user',
        //             pillsLabel: "Mizuho",
        //         }
        //     ]
        //     this.dateSlide4='04/10/2022';
        //     this.iconNameSlide4='Clip';

        //     this.headingTextSlide5='Renewables Q&A';
        //     this.summaryText5='List of open questions that we need help on';
        //     this.descriptionTextSlide5='1. Does anyone have knowledge about the regulation that congress passed last year about privacy in the CX industry?\n2. What are some conferences / events our team should attend?\n3. Besides Peter Walter, are there any other experts we know in this sector?\n4. Is there any application of AI technology (powerful prediction capabilities of AI) in this sector?';
        //     this.pillsSlide5 = [
        //         {
        //             id: '1',
        //             pillsIcon: 'custom:custom20',
        //             pillsLabel: "ESG – Energy",
        //         },
        //         {
        //             id: '2',
        //             pillsIcon: 'standard:user',
        //             pillsLabel: "Christine Wilkinson",
        //         },
        //         {
        //             id: '3',
        //             pillsIcon: 'standard:user',
        //             pillsLabel: "Robert Lozano",
        //         },
        //         {
        //             id: '4',
        //             pillsIcon: 'standard:user',
        //             pillsLabel: "Michele Chandler",
        //         }
        //     ]
        //     this.dateSlide5='04/10/2022';
        //     this.iconNameSlide5='Clip';
        // }


        if(this.recordId=='a0p8c00000Bd96ZAAR') { 
            this.headingTextSlide1='Key trends in gene therapy market';
            this.summaryText1 = '';
            this.descriptionTextSlide1='The gene therapy market is showing rapid expansion in both therapeutic focus and financial backing. Key players are emphasizing rare diseases and precision medicine, with significant investment flowing from venture capital. This clip provides an overview of the major industry shifts, including competitive dynamics and leading companies driving innovation, to inform sourcing and partnership strategy.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Gene Therapy",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Market Trends",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Lauren Murphy",
                }
            ]
            this.dateSlide1='05/05/2024';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide1='Clip';

            this.headingTextSlide2='New acquisition targets identified';
            this.summaryText2='';
            this.descriptionTextSlide2='A recent market review identified multiple potential acquisition targets that align well with Purespring\'s therapeutic objectives. Each target company has been evaluated for technology fit, financial viability, and strategic benefit, highlighting opportunities for Purespring to expand its platform and portfolio in high-growth therapeutic areas.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Acquisition Targets",
                },
                
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                }
            ]
            this.dateSlide2='07/09/2024';
            this.iconNameSlide2='Clip';

           
            this.headingTextSlide3='Emerging regulations impacting biotech';
            this.summaryText3='';
            this.descriptionTextSlide4='From the meeting with Rick Rozman:\nLong-sizzling interest in green hydrogen ignited with the IRA’s enactment in August 2022. The law’s $3 per kilogram tax credit for eligible “clean” hydrogen could make it price-competitive with higher carbon “gray” hydrogen in much of the country. While challenges such as lack of infrastructure still make hydrogen uneconomic for some uses, new IRA-driven economics could open avenues for renewable energy developers and producers to benefit in 2023.\nFrom our Cyber expert, John Harper:\nOne sign that the renewable energy industry is maturing is that it’s increasingly the target of cyberattacks. Cyber threats are expected to rise in 2023 and beyond as the clean energy transition progresses, focusing on both utility-scale and distributed renewable energy resources. Utilities and renewable developers are also expected to continue staffing up cybersecurity departments amid a growing gap in qualified cybersecurity talent.\nFrom KPMG:\nBy mid-2022, the US offshore wind project development pipeline had grown to more than 40 gigawatts (GW) of potential generating capacity across 12 states. Currently, just 42 megawatts (MW) of capacity is operational, about 1 GW is under construction, and almost 19 GW is in the permitting phase. A further 20 GW is in the siting and planning phases and will likely take many more years to develop. So, the next few years could be critical for addressing challenges to unlock that growth.';
            this.pillsSlide3 = [
               
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Regulatory Compliance",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                }
            ]
            this.dateSlide3='12/09/2023';
            this.iconNameSlide3='Clip';

            this.headingTextSlide4='Potential co-investment opportunities';
            this.summaryText4='';
            this.descriptionTextSlide3='Several co-investment opportunities have been identified alongside prominent private equity and venture capital firms. This clip provides a breakdown of potential co-investors, key sectors of interest, and the advantages of shared investment approaches that could amplify Purespring\'s reach in the biotech sector.';
            this.pillsSlide4 = [
               
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Co-investment",
                },

                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Mark Stanley",
                }
            ]
            this.dateSlide4='09/16/2024';
            this.iconNameSlide4='Clip';

            this.headingTextSlide5='Strategic insights on competitive landscape';
            this.summaryText5='';
            this.descriptionTextSlide5='This clip provides strategic insights on the competitive landscape, focusing on industry leaders and emerging players in gene therapy. It evaluates current trends in M&A activity, innovation areas, and potential disruptions. These insights will guide Purespringâ€™s strategic approach in positioning itself within the market for both organic and inorganic growth.';
            this.pillsSlide5 = [
              
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Competitive Landscape",
                },

                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michelle Chandler",
                }
            ]
            this.dateSlide5='11/09/2023';
            this.iconNameSlide5='Clip';

            
        }

        else if(this.recordId=='a0p8c000007se6OAAQ' || this.recordId=='a0p8c00000B7CcYAAV' || this.recordId=='a0p8c000007sgM2AAI' || this.recordId=='a0p8c000007rmmsAAA' || this.recordId=='a0p8c00000COVh8AAH') { 
            this.headingTextSlide1='Challenges in the renewables industry';
            this.summaryText1 = '';
            this.descriptionTextSlide1='1. Cost: While the cost of renewable energy technologies has decreased significantly over the years, it still remains a challenge for the industry to compete with conventional energy sources like coal and natural gas. This is especially true for large-scale renewable energy projects.\n\n2. Intermittency: Renewable energy sources like wind and solar are intermittent, meaning they can only generate electricity when the wind is blowing or the sun is shining. This makes it difficult to rely solely on renewable energy sources for electricity.\n\n3. Storage: Energy storage technologies like batteries are still expensive and not yet efficient enough to store large amounts of renewable energy for long periods of time. This limits the ability of renewables to provide electricity during periods of high demand or when the wind isn\'t blowing or the sun isn\'t shining.\n\n4. Grid infrastructure: The existing electricity grid infrastructure was not designed to accommodate large amounts of intermittent renewable energy sources. Upgrades to the grid are needed to accommodate the integration of renewable energy sources into the grid.\n\n5. Policy and regulatory barriers: Policy and regulatory barriers can create obstacles for the development and deployment of renewable energy technologies. This includes policies that favor conventional energy sources over renewables, as well as regulations that make it difficult for renewable energy projects to obtain financing or permits.\n\n6. Public perception: Finally, there are still some misconceptions and negative perceptions about renewable energy technologies among the public. This can create resistance to the development of renewable energy projects in certain communities';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }
            ]
            this.dateSlide1='03/30/2023';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide1='Clip';

            this.headingTextSlide2='Renewables Expert Insights';
            this.summaryText2='A reflective look at expert guidance on managing risks in the renewable energy sector, touching on geographical, technological, strategic, and ESG compliance risks.';
            this.descriptionTextSlide2='Karen McWilliam: From our interactions, it was evident that Karen McWilliam played a crucial role in enhancing our risk management strategies for renewable energy investments. She emphasized the importance of diversification, not just in technology but also in geographical locations, to mitigate environmental and operational risks. Her guidance was instrumental in navigating the challenges posed by natural disasters and technological obsolescence, underscoring the need for robust insurance solutions and risk assessment models tailored to the renewable energy sector\'s unique demands.\nPeter Walter: Peter Walter\'s strategic insights, especially regarding Project Cue, were invaluable in understanding the complex landscape of market entry for renewable energy investments. His analysis helped outline the critical steps needed to evaluate market saturation and regulatory hurdles effectively. Drawing from L.E.K. Consulting\'s rich experience, his recommendations provided a clear roadmap for mitigating strategic risks and seizing opportunities in the renewable energy market.\nJohn Whitmore: "ohn Whitmore\'s expertise in financial modeling and risk analysis brought a new depth to our understanding of the financial intricacies of renewable energy projects. His work on Project Pearl, in particular, showcased the importance of incorporating dynamic variables such as regulatory changes and subsidy rates into our financial planning. Deloitte\'s approach, enriched by Whitmore\'s contributions, enabled a more nuanced analysis of investment risks and opportunities.\nJane White: Jane White\'s focus on ESG compliance and sustainability goals highlighted the growing importance of these factors in managing reputational risk and securing investor confidence. Her insights were pivotal in demonstrating how sustainability practices could be integrated into our operational strategies, offering a competitive edge in the market. The frameworks developed under her guidance at PwC have been key in aligning our investments with broader environmental and social goals.';
            this.pillsSlide2 = [
                
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                }
            ]
            this.dateSlide2='02/23/2024';
            this.iconNameSlide2='Clip';

            // this.headingTextSlide3='CalSTRS Private Equity insights';
            // this.summaryText3='';
            // this.descriptionTextSlide3='Advent International\nAdvent International, one of the longest-standing and well-respected global private equity firms, continues to impress in the market with their performance. Recently, CalSTRS highlighted the consistent above-average returns of Advent\'s Global Private Equity IX, a fund launched in 2019, which primarily focuses on buyouts in Europe and North America. In addition to strong financial results, Advent recently made headlines with a successful exit from its three-year-old investment in WhiteWave, a health-conscious food brand, delivering a 2.5x return on its initial investment. Furthermore, Advent\'s commitment to ESG principles was recently recognized when they were awarded the "Sustainable Investment Firm of the Year" by PE News. With robust networks in the industries they operate, Advent is on track to continue its impressive streak in the coming years.\n\nWarburg Pincus\nWarburg Pincus remains at the forefront of the private equity sector with consistent high-performing funds and a diverse portfolio that spans various industries and regions. CalSTRS underscored the notable performance of Warburg Pincus\'s latest Asia-focused fund, which has seen a series of successful deals, notably in the tech and healthcare sectors. The fund recently announced its significant investment in ByteDance, the parent company of TikTok, which has since tripled in value. Additionally, Warburg Pincus\'s Real Estate Fund recently closed a high-profile deal, acquiring a prime commercial property in New York, signaling a bullish outlook on post-pandemic real estate markets. Given their dynamic investment strategy and strong track record, Warburg Pincus stands poised to deliver outstanding results for its investors in the coming years. ';
            // this.pillsSlide3 = [
                
            //     {
            //         id: '1',
            //         pillsIcon: 'standard:user',
            //         pillsLabel: "Robert Lozano",
            //     }
            // ]
            // this.dateSlide3='02/10/2023';
            // this.iconNameSlide3='Clip';

            this.headingTextSlide3='Meeting Prep Research for CleanChoice CEO';
            this.summaryText3='Collated intelligence about hydro from past meeting intel with Rick Rozman, John Harper and KPMG';
            this.descriptionTextSlide4='From the meeting with Rick Rozman:\nLong-sizzling interest in green hydrogen ignited with the IRA’s enactment in August 2022. The law’s $3 per kilogram tax credit for eligible “clean” hydrogen could make it price-competitive with higher carbon “gray” hydrogen in much of the country. While challenges such as lack of infrastructure still make hydrogen uneconomic for some uses, new IRA-driven economics could open avenues for renewable energy developers and producers to benefit in 2023.\nFrom our Cyber expert, John Harper:\nOne sign that the renewable energy industry is maturing is that it’s increasingly the target of cyberattacks. Cyber threats are expected to rise in 2023 and beyond as the clean energy transition progresses, focusing on both utility-scale and distributed renewable energy resources. Utilities and renewable developers are also expected to continue staffing up cybersecurity departments amid a growing gap in qualified cybersecurity talent.\nFrom KPMG:\nBy mid-2022, the US offshore wind project development pipeline had grown to more than 40 gigawatts (GW) of potential generating capacity across 12 states. Currently, just 42 megawatts (MW) of capacity is operational, about 1 GW is under construction, and almost 19 GW is in the permitting phase. A further 20 GW is in the siting and planning phases and will likely take many more years to develop. So, the next few years could be critical for addressing challenges to unlock that growth.';
            this.pillsSlide3 = [
               
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }
            ]
            this.dateSlide3='02/10/2023';
            this.iconNameSlide3='Clip';

            this.headingTextSlide4='Asia Pacific Petroleum Conference 2022, Singapore ';
            this.summaryText4='';
            this.descriptionTextSlide3='Saudi Aramco raised its multi-billion dollar investment in China by finalizing and upgrading a planned joint venture in northeast China and acquiring an expanded stake in a privately controlled petrochemical group. Aramco agreed to acquire a 10% stake in privately controlled Rongsheng Petrochemical Co Ltd for about $3.6 billion. From Deloitte report: By practicing capital discipline and focusing on cash flow generation and payout, the global upstream industry is projected to generate its highest-ever free cash flows of $1.4 trillion by the end of 2022 (at an assumed annual Brent oil price of $106 per barrel). Now all eyes are on upstream companies to see if they will continue to prioritize shareholder payouts or increase their hydrocarbon reinvestment rate, driven by the urgency to provide affordable energy to the world. Supportive policies, in combination with higher O&G cash flows in 2022, have enabled O&G companies to increase investment in clean energy. While this investment is expected to continue increasing, several factors could influence the pace of investment or shift the clean energy focus over the next 12 months. ';
            this.pillsSlide4 = [
               
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }
            ]
            this.dateSlide4='11/15/2022';
            this.iconNameSlide4='Clip';

            this.headingTextSlide5='Summary of Key Conversations with Consultants';
            this.summaryText5='';
            this.descriptionTextSlide5='We recently had a discussion with Cambridge Associates, a leading global investment firm known for its deep expertise in alternative assets. The team at Cambridge shared some invaluable insights on fund managers they\'ve been collaborating with, specifically those bringing funds to the market in the renewables sector.\n\nOne noteworthy mention was GreenTech Ventures, which is soon launching its \'Clean Energy Transition Fund\'. This fund aims to capitalize on emerging technologies and solutions addressing the global shift away from fossil fuels. GreenTech has a track record of investing in innovative startups focused on solar, wind, and energy storage solutions. Their recent exit from SolarNova, a photovoltaic solutions provider, yielded a remarkable 3x return.\n\nAnother manager on Cambridge\'s radar is Nexa Renewables. They\'re gearing up for their \'Nexa Green Growth Fund III\', focusing on advanced renewables and green infrastructure projects in emerging markets. Having successfully managed two prior funds, Nexa\'s team demonstrated their prowess by spearheading a major hydroelectric project in Southeast Asia, which now powers over 50,000 homes and has significantly reduced carbon emissions in the region.\n\nCambridge Associates emphasized the growing investor interest in renewables, driven by both potential returns and the global push towards sustainability. They believe that these fund managers, among others in their network, are well-positioned to offer compelling investment opportunities in the near future.';
            this.pillsSlide5 = [
              
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Richard Fisher",
                }
            ]
            this.dateSlide5='04/10/2022';
            this.iconNameSlide5='Clip';

            
        }

        else if(this.recordId=='a0p8c00000Bd96VAAR') { 
            this.headingTextSlide1='Insights on Emerging HealthTech Leaders';
            this.summaryText1 = '';
            this.descriptionTextSlide1='The HealthTech Investor Forum provided valuable insights into emerging leaders in digital health and gene therapy. Several companies demonstrated advancements in patient-centric technology and genetic treatments. These insights will inform Purespringâ€™s acquisition strategy, particularly in targeting companies focused on remote patient monitoring and personalized medicine.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "HealthTech Investor Forum",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Lauren Murphy",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Digital Health",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Gene Therapy",
                }
            ]
            this.dateSlide1='07/04/2024';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide1='Clip';

            this.headingTextSlide2='New Regulatory Considerations in Gene Therapy';
            this.summaryText2='';
            this.descriptionTextSlide2='The forum highlighted updated regulatory considerations affecting gene therapy investments, with a focus on cross-border transactions. New requirements in data protection and clinical trial compliance were discussed, impacting Purespring\'s approach to future deals. Adjustments in due diligence processes are being implemented to meet these standards and mitigate risks.';
            this.pillsSlide2 = [
                
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Regulatory Compliance",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "HealthTech Investor Forum",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Cross-border Investments",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Lauren Murphy",
                }
            ]
            this.dateSlide2='01/22/2024';
            this.iconNameSlide2='Clip';

            this.headingTextSlide3='Challenges in the renewables industry';
            this.summaryText3='';
            this.descriptionTextSlide4='1. Cost: While the cost of renewable energy technologies has decreased significantly over the years, it still remains a challenge for the industry to compete with conventional energy sources like coal and natural gas. This is especially true for large-scale renewable energy projects.\n2. Intermittency: Renewable energy sources like wind and solar are intermittent, meaning they can only generate electricity when the wind is blowing or the sun is shining. This makes it difficult to rely solely on renewable energy sources for electricity.\n3. Storage: Energy storage technologies like batteries are still expensive and not yet efficient enough to store large amounts of renewable energy for long periods of time. This limits the ability of renewables to provide electricity during periods of high demand or when the wind isn\'t blowing or the sun isn\'t shining.\n4. Grid infrastructure: The existing electricity grid infrastructure was not designed to accommodate large amounts of intermittent renewable energy sources. Upgrades to the grid are needed to accommodate the integration of renewable energy sources into the grid.\n5. Policy and regulatory barriers: Policy and regulatory barriers can create obstacles for the development and deployment of renewable energy technologies. This includes policies that favor conventional energy sources over renewables, as well as regulations that make it difficult for renewable energy projects to obtain financing or permits.\n6. Public perception: Finally, there are still some misconceptions and negative perceptions about renewable energy technologies among the public. This can create resistance to the development of renewable energy projects in certain communities';
            this.pillsSlide3 = [
               
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }
            ]
            this.dateSlide3='03/30/2023';
            this.iconNameSlide3='Clip';

            this.headingTextSlide4='Renewables Expert Insights';
            this.summaryText4='';
            this.descriptionTextSlide3='Karen McWilliam: From our interactions, it was evident that Karen McWilliam played a crucial role in enhancing our risk management strategies for renewable energy investments. She emphasized the importance of diversification, not just in technology but also in geographical locations, to mitigate environmental and operational risks. Her guidance was instrumental in navigating the challenges posed by natural disasters and technological obsolescence, underscoring the need for robust insurance solutions and risk assessment models tailored to the renewable energy sector\'s unique demands.\nPeter Walter: Peter Walter\'s strategic insights, especially regarding Project Cue, were invaluable in understanding the complex landscape of market entry for renewable energy investments. His analysis helped outline the critical steps needed to evaluate market saturation and regulatory hurdles effectively. Drawing from L.E.K. Consulting\'s rich experience, his recommendations provided a clear roadmap for mitigating strategic risks and seizing opportunities in the renewable energy market.\nJohn Whitmore: "ohn Whitmore\'s expertise in financial modeling and risk analysis brought a new depth to our understanding of the financial intricacies of renewable energy projects. His work on Project Pearl, in particular, showcased the importance of incorporating dynamic variables such as regulatory changes and subsidy rates into our financial planning. Deloitte\'s approach, enriched by Whitmore\'s contributions, enabled a more nuanced analysis of investment risks and opportunities.\nJane White: Jane White\'s focus on ESG compliance and sustainability goals highlighted the growing importance of these factors in managing reputational risk and securing investor confidence. Her insights were pivotal in demonstrating how sustainability practices could be integrated into our operational strategies, offering a competitive edge in the market. The frameworks developed under her guidance at PwC have been key in aligning our investments with broader environmental and social goals.';
            this.pillsSlide4 = [
               
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                }
            ]
            this.dateSlide4='02/23/2024';
            this.iconNameSlide4='Clip';

            this.headingTextSlide5='Meeting Prep Research for CleanChoice CEO';
            this.summaryText5='';
            this.descriptionTextSlide5='From the meeting with Rick Rozman:\nLong-sizzling interest in green hydrogen ignited with the IRA’s enactment in August 2022. The law’s $3 per kilogram tax credit for eligible “clean” hydrogen could make it price-competitive with higher carbon “gray” hydrogen in much of the country. While challenges such as lack of infrastructure still make hydrogen uneconomic for some uses, new IRA-driven economics could open avenues for renewable energy developers and producers to benefit in 2023.\nFrom our Cyber expert, John Harper:\nOne sign that the renewable energy industry is maturing is that it’s increasingly the target of cyberattacks. Cyber threats are expected to rise in 2023 and beyond as the clean energy transition progresses, focusing on both utility-scale and distributed renewable energy resources. Utilities and renewable developers are also expected to continue staffing up cybersecurity departments amid a growing gap in qualified cybersecurity talent.\nFrom KPMG:\nBy mid-2022, the US offshore wind project development pipeline had grown to more than 40 gigawatts (GW) of potential generating capacity across 12 states. Currently, just 42 megawatts (MW) of capacity is operational, about 1 GW is under construction, and almost 19 GW is in the permitting phase. A further 20 GW is in the siting and planning phases and will likely take many more years to develop. So, the next few years could be critical for addressing challenges to unlock that growth.';
            this.pillsSlide5 = [
              
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }
            ]
            this.dateSlide5='02/10/2023';
            this.iconNameSlide5='Clip';

            
        }

        else if(this.recordId=='a0p8c000007rl23AAA') { 
            this.headingTextSlide1='Advisor Intelligence';
            this.summaryText1 = 'William Blair & Company is the best positioned to win the mandate, given its close relationship with Senture\'s management team and deep understanding of the BPO sector. However, Piper Sandler and Lincoln International could also be strong contenders depending on Senture\'s specific priorities and deal criteria.';
            this.descriptionTextSlide1='Houlihan Lokey: Houlihan Lokey has a strong relationship with Senture, having previously worked on debt financing transactions. The bank believes that Senture is in a strong financial position and is well-positioned for growth. However, the bank\'s limited experience in the BPO sector may limit its ability to fully understand Senture\'s unique value proposition.\nWilliam Blair & Company: William Blair & Company has a close relationship with Senture\'s management team and has previously advised the company on strategic initiatives. The bank is well-versed in the BPO sector and has a deep understanding of Senture\'s competitive landscape. However, the bank may be too closely tied to Senture\'s management team to provide an objective perspective on potential buyers.\nPiper Sandler: Piper Sandler has a solid understanding of the BPO sector and has previously advised on sell-side transactions in the space. The bank has a good working relationship with Senture and has a strong understanding of the company\'s financials. However, the bank\'s lack of experience with cybersecurity solutions may limit its ability to fully understand Senture\'s value proposition.\nLincoln International: Lincoln International has extensive experience in the BPO sector and has advised on numerous M&A transactions in the space. The bank has a good understanding of Senture\'s competitive landscape and is well-positioned to identify potential buyers. However, the bank\'s limited relationship with Senture may hinder its ability to win the mandate.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Early Opportunity - Senture",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Houlihan Lokey",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "William Blair",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Piper Sandler",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Lincoln International",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '8',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '9',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '10',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }
            
            ]
            this.dateSlide1='03/24/2023';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide1='Clip';

            this.headingTextSlide2='Competitor Summary';
            this.summaryText2='Details notes about Senture\'s competitors';
            this.descriptionTextSlide2='Convergys Corporation: Convergys is a global provider of customer management services, including customer service, technical support, and sales. The company has a presence in over 30 countries and serves clients in a variety of industries.\nEXL Service Holdings, Inc.: EXL is a provider of business process outsourcing services, including finance and accounting outsourcing, operations management, and customer service. The company serves clients in a variety of industries, including healthcare, insurance, and banking.\niQor Holdings Inc.: iQor is a provider of business process outsourcing services, including customer care, collections, and technical support. The company has a presence in over 18 countries and serves clients in a variety of industries.\nSutherland Global Services Inc.: Sutherland is a global provider of business process outsourcing services, including customer care, finance and accounting, and supply chain management. The company has a presence in over 20 countries and serves clients in a variety of industries.\nSykes Enterprises, Incorporated: Sykes is a global provider of customer contact management solutions and services, including customer care, technical support, and sales. The company has a presence in over 20 countries and serves clients in a variety of industries.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Early Opportunity - Senture",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Convergys Corporation",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "EXL Service Holdings",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "iQor Goldings Inc.",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Sutherland Global Services Inc.",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Sykes Enterprises",
                },
                {
                    id: '8',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Incorporated",
                },
                {
                    id: '9',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '10',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '11',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }
            ]
            this.dateSlide2='01/05/2023';
            this.iconNameSlide2='Clip';

            this.headingTextSlide3='M&A Synergies';
            this.summaryText3='M&A Market analysis covering opperational, market, talent, and cost synergies.';
            this.descriptionTextSlide3='Operational Synergies: Senture, Convergys, EXL Service Holdings, iQor, Sutherland Global Services, and Sykes Enterprises may have potential operational synergies related to shared processes, technologies, and best practices. For example, if Senture and Convergys both use similar software platforms for managing customer data, there may be opportunities to integrate those platforms and streamline processes across both companies.\nMarket Synergies: Senture and its competitors may have complementary strengths in different geographic regions, industry verticals, or service offerings. For example, there may be opportunities for market synergies if Senture and iQor have expertise in different areas of data management, or if Sykes Enterprises has a strong presence in a specific industry vertical that Senture can leverage.\nCost Synergies: Senture and its competitors may be able to achieve cost synergies related to economies of scale, shared infrastructure, or streamlined operations. For example, if Senture and Sutherland Global Services both have call centers in different locations, there may be opportunities to consolidate those call centers and reduce overhead costs.\nTalent Synergies: Given that the outsourcing and data management services sector is highly dependent on skilled employees, there may be opportunities for Senture and its competitors to share talent, expertise, and resources. For example, if Senture and EXL Service Holdings both have specialized teams in different areas of data management, there may be opportunities to combine those teams and offer a broader range of services to clients.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Early Opportunity - Senture",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Convergys Corporation",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "EXL Service Holdings",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "iQor Goldings Inc.",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Sutherland Global Services Inc.",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Sykes Enterprises",
                },
                {
                    id: '8',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Incorporated",
                },
                {
                    id: '9',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '10',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '11',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }
            ]
            this.dateSlide3='12/22/2022';
            this.iconNameSlide3='Clip';

            this.headingTextSlide4='Senture Analysis';
            this.summaryText4='PortCo insights about Senture';
            this.descriptionTextSlide4='Positive Feedback:\nJohn Smith, CEO of Acme Corp, previously evaluated acquiring Senture and noted that they had a strong reputation in the outsourcing and data management services sector.\nEmily Johnson, COO of TwitchTV Inc, recently outsourced some data management services to Senture and was impressed with the quality of work and level of service.\nTechnology and Innovation:\nMichael Chen, CTO of Innovate LLC, noted that Senture had a strong focus on technology and innovation, which could be a valuable asset in a potential acquisition.\nCultural Fit:\nSarah Lee, HR Director of Talent Solutions Group, expressed concerns about potential cultural differences between their company and Senture, and suggested that cultural fit would be an important consideration in any acquisition.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Early Opportunity - Senture",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "John Smith",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Acme Corp",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Emily Johnson",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "TwitchTV",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Michael Chen",
                },
                {
                    id: '8',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Sara Lee Talent Solutions Group",
                },
                {
                    id: '9',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '10',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '11',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }
            ]
            this.dateSlide4='03/20/2022';
            this.iconNameSlide4='Clip';

            this.headingTextSlide5='Expert Analysis';
            this.summaryText5='Consolidated intel about Senture from various meetings with MckInsey, John Smith, PwC Consulting, and Deloitte Consulting';
            this.descriptionTextSlide5='Market and Industry:\n• McKinsey & Company, a consulting firm, reported that the outsourcing and data management services industry is expected to continue to grow at a steady pace, which presents a favorable market for Senture.\n• John Smith, a well-known figure in the BPO sector, provided feedback on Senture\'s innovative approach to technology, drawing on his extensive experience in the industry. John has over 25 years of experience in the BPO sector, having previously worked as the CEO of a major outsourcing company before transitioning to consulting.\nFinancials:\n• PwC Consulting provided analysis on Senture\'s financials, which indicate a stable and well-managed business with steady revenue growth over the past few years and a healthy profit margin.\nPotential Risks:\n• Deloitte Consulting highlighted the potential risks associated with Senture\'s focus on technology and innovation, which could require ongoing investments and lead to increased costs if not managed properly.\n• BPO Strategies noted the highly competitive nature of the outsourcing and data management services industry, and the risk of losing clients to larger players or new entrants in the market.\nOverall, based on the feedback from these consulting firms and industry experts, Senture appears to be a stable and well-managed business with a strong reputation in the industry. John Smith\'s endorsement of Senture\'s innovative approach to technology reinforces the potential strength of this aspect of the business.\nThe potential risks highlighted by Deloitte Consulting and BPO Strategies would need to be carefully managed, but do not appear to be insurmountable. I believe that Senture could be a strong acquisition target for the right buyer, and further due diligence and analysis would be necessary to fully evaluate their potential.';
            this.pillsSlide5 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Early Opportunity - Senture",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture, McKinsey & Company",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "John Smith",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "PwC Consulting",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Deloitte Consulting",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "BPO Stategies",
                },                
                {
                    id: '7',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '8',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '9',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Michele Chandler",
                }
            ]
            this.dateSlide5='03/15/2021';
            this.iconNameSlide5='Clip';
        }


        else if(this.recordId=='a0p8c00000BSToxAAH') { 
            this.headingTextSlide1='Finance Review';
            this.summaryText1 = '';
            this.descriptionTextSlide1='Financial Performance: This would involve an analysis of the company\'s historical financial data, including revenue, profit margins, cash flows, and EBITDA (earnings before interest, taxes, depreciation, and amortization). They would also look at financial trends and growth rates.\n\nFinancial Position: This would involve an analysis of the company\'s balance sheet, including its assets, liabilities, and equity. The finance department would look at the company\'s capital structure, liquidity ratios (like the current ratio or quick ratio), and solvency ratios (like the debt to equity ratio).\n\nValuation: The finance department would typically conduct a valuation of the company using methods such as Discounted Cash Flow (DCF), Price to Earnings (P/E) ratio, or other valuation methods as applicable.\n\nCapital Investment Analysis: If the company is considering an acquisition or a significant investment in another company, the finance department would typically conduct a capital budgeting analysis. This could include a Net Present Value (NPV) or Internal Rate of Return (IRR) analysis to estimate the potential return on the investment.\n\nRisk Analysis: The finance department would typically conduct a risk analysis, which could include a sensitivity analysis or scenario analysis. This would involve assessing the potential impact of different risks on the company\'s financial performance.\n\nSynergies and Cost Savings: In case of a potential acquisition, the finance team would also try to quantify the potential financial synergies and cost savings. This could include operational efficiencies, cost savings due to economies of scale, or increased revenues due to cross-selling opportunities.\n\nIntegration Costs: In case of a potential acquisition, they would also estimate the costs of integrating the two companies, including any necessary restructuring costs, IT integration costs, or other related expenses.\n\nImpact on Mediq\'s Financials: They would also assess the impact of the potential investment on Mediq\'s own financials. This could include the impact on earnings per share, return on investment, debt levels, and other key financial metrics.';
            this.pillsSlide1 = [                
            
            ]
            this.dateSlide1='03/24/2023';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide1='Clip';

            this.headingTextSlide2='Legal feedback';
            this.summaryText2='';
            this.descriptionTextSlide2='Contractual Obligations and Liabilities: The legal team would review the target company\'s existing contracts with suppliers, customers, employees, and other third parties to understand any obligations, restrictions, or liabilities that may affect the investment or acquisition.\n\nRegulatory Compliance: The legal department would review the target company\'s compliance with relevant laws and regulations. This could include things like data protection and privacy laws, environmental regulations, labor laws, and industry-specific regulations. Any non-compliance could pose a legal and financial risk.\n\nIntellectual Property: The legal team would assess the target company\'s intellectual property assets (patents, trademarks, copyrights, etc.), their validity, and any potential disputes or infringements. Intellectual property could be a significant part of the company\'s value, especially for tech or pharmaceutical companies.\n\nLegal Disputes: The legal department would look into any ongoing or potential legal disputes involving the target company. This could include things like litigation, arbitration, or regulatory investigations.\n\nCorporate Structure and Governance: The legal team would review the target company\'s corporate structure and governance. This could include things like the company\'s articles of incorporation, bylaws, and shareholder agreements.\n\nDue Diligence Process: The legal team would oversee the legal due diligence process, ensuring that all relevant legal documents and records are reviewed and any potential legal issues are identified.\n\nTransaction Structure and Documents: In case of an acquisition, the legal department would also be involved in structuring the transaction and drafting or reviewing the transaction documents. This could include things like the letter of intent, the purchase agreement, and any related documents.\n\nLegal Risks: Finally, the legal team would assess any potential legal risks associated with the investment or acquisition and provide advice on how to mitigate these risks.';
            this.pillsSlide2 = [
                
            ]
            this.dateSlide2='01/05/2023';
            this.iconNameSlide2='Clip';

            this.headingTextSlide3='Operations';
            this.summaryText3='';
            this.descriptionTextSlide3='Supply Chain and Logistics: They would assess how efficient and reliable the company\'s supply chain is. Any supply chain vulnerabilities can have significant impacts on the company\'s ability to deliver its products or services.\n\nProduct/Service Delivery: They would evaluate how well the company can deliver its products or services. This includes looking at the quality of the products or services, as well as the company\'s capacity to meet demand.\n\nOperational Efficiency: They would examine how efficient the company\'s operations are. This includes looking at things like the company\'s operational costs, productivity levels, and use of technology.\n\nFacilities and Equipment: They would look at the condition and suitability of the company\'s facilities and equipment. If the company\'s facilities or equipment are outdated or in poor condition, it could require significant investment to upgrade or replace them.\n\nOperational Risks: They would assess any operational risks that could affect the company\'s ability to operate smoothly. This could include things like the risk of equipment failure, supply chain disruptions, or labor shortages.';
            this.pillsSlide3 = [
                
            ]
            this.dateSlide3='12/22/2022';
            this.iconNameSlide3='Clip';

            this.headingTextSlide4='IT';
            this.summaryText4='';
            this.descriptionTextSlide4='Technology Stack: The IT team would evaluate the technology stack used by the target companies. This includes the platforms, tools, and programming languages they use, and whether these are up-to-date, secure, and efficient.\n\nInfrastructure: They would review the company\'s IT infrastructure, including hardware, networks, databases, and servers. A robust, scalable, and reliable IT infrastructure is important for most modern businesses.\n\nCybersecurity: The IT department would assess the company\'s cybersecurity measures. This includes how they protect their data and systems from cyber threats, and whether they are in compliance with relevant data protection laws and regulations.\n\nData Management: The IT team would look at how the company manages its data. This includes how they collect, store, process, and use data, and whether they do this in a way that is secure, efficient, and compliant with laws and regulations.\n\nSoftware and Applications: The IT department would review the software and applications used by the company, and whether they are up-to-date, secure, and efficient. They would also look at how well these integrate with other systems.\n\nDigital Capabilities: The IT team would assess the company\'s digital capabilities, such as e-commerce, digital marketing, and other digital services. This is particularly important for tech-focused companies or those in digital-intensive industries.\n\nIT Strategy: The IT department would assess whether the company has a clear and effective IT strategy, and whether this aligns with their overall business strategy.';
            this.pillsSlide4 = [
                
            ]
            this.dateSlide4='03/20/2022';
            this.iconNameSlide4='Clip';

            this.headingTextSlide5='HR';
            this.summaryText5='';
            this.descriptionTextSlide5='Culture Compatibility: The HR team would evaluate the culture of the target company. Culture compatibility can greatly influence the success of an investment or acquisition, as significant cultural differences can lead to misunderstandings, reduced morale, and higher employee turnover.\n\nTalent Assessment: The HR department would evaluate the quality and depth of talent in the target company. This includes assessing the skills, experiences, and capabilities of the leadership team and key employees.\n\nEmployee Engagement and Satisfaction: HR would review data on employee engagement and satisfaction, if available. High levels of engagement and satisfaction can be indicators of a positive work environment and effective management.\n\nCompensation and Benefits: The HR team would review the target company\'s compensation and benefits programs. Differences in compensation and benefits can lead to issues during the integration process, and it\'s important to understand these up front.\n\nLabor Relations: If the target company has a unionized workforce, HR would review the company\'s labor relations, including any existing or potential labor disputes.\n\nTraining and Development: HR would evaluate the training and development programs of the target company. This includes assessing the quality of onboarding programs, continuous learning opportunities, and career development programs.\n\nSuccession Planning: HR would also look at the target company\'s succession planning for key roles. Effective succession planning can be an indicator of a well-run company and can also help to reduce risk.\n\nWorkforce Planning: HR would consider the company\'s workforce planning strategy, including how it aligns with the company\'s business strategy, and how effectively the company has been able to fill key roles.';
            this.pillsSlide5 = [
                
            ]
            this.dateSlide5='03/15/2021';
            this.iconNameSlide5='Clip';
        }

        else if(this.recordId=='a0p8c000007rkt5AAA') { 
            this.headingTextSlide1='Bryant Business Solutions (CIM Decline)';
            this.summaryText1 = 'Intel we can use when researching for the next buyer list why they declined the company';
            this.descriptionTextSlide1='After reviewing the Confidential Information Memorandum (CIM), we decided to decline the investment opportunity due to the following reasons:\n• Lack of scalability: Although ABC Business Services has a solid customer base and a track record of steady revenue growth, we determined that the company\'s business model lacked the scalability necessary to support significant expansion.\n• Misalignment with investment criteria: Our investment strategy at the time was focused on larger companies with the potential for significant growth and a clear path to exit within 3-5 years. ABC Business Services did not align with this criteria.\nDespite these factors, we believe that ABC Business Services has the potential to be a successful business in the long term. However, based on our investment strategy and objectives, we have decided to pass on this opportunity.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Bryant Business Solutions",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Christine Wilkinson",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Payroll & Benefits Deals",
                }
                
            
            ]
            this.dateSlide1='03/30/2023';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide1='Clip';

            this.headingTextSlide2='BDO USA (Management Meeting Decline)';
            this.summaryText2='Intel we should ensure this intel is re-used for our next Mandate.';
            this.descriptionTextSlide2='We have decided to decline the investment opportunity. Despite the company\'s strong reputation in the accounting industry and its impressive portfolio of clients, we ultimately determined that it did not meet our investment criteria.\nWhile BDO USA, LLP has a solid track record of financial performance and a well-respected brand, we found that its growth potential was limited by its focus on traditional accounting services. Additionally, we identified concerns about the company\'s ability to adapt to emerging trends in the industry, including the increasing demand for digital services and the impact of regulatory changes.\nAfter carefully evaluating the CIM and conducting discussions with the management team, we concluded that the potential return on investment did not outweigh the risks associated with the investment. As a result, we have decided to decline the opportunity and will continue to search for investment opportunities that align with our investment strategy and criteria.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "BOD USA",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Payroll & Benefits Deals",
                }
            ]
            this.dateSlide2='01/05/2023';
            this.iconNameSlide2='Clip';

            this.headingTextSlide3='KAI Partners (Dropped after IOI)';
            this.summaryText3='Critical information about their risk profile';
            this.descriptionTextSlide3='Deal Summary:\n• Submitted an IOI for KAI Partners, a small private company in the US business services sector.\n• Conducted additional due diligence and engaged in negotiations with the company.\n• Decided to drop out of the deal due to concerns about the company\'s high levels of debt and limited growth potential in its current market.\n• Noted potential for improvement in the company\'s operational efficiency and potential expansion into new markets.\n• Continued to monitor the company\'s performance and explore other potential targets in the business services sector.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "KAI Partners",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Payroll & Benefits Deals",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Lauren Murphy",
                }
            ]
            this.dateSlide3='02/02/2023';
            this.iconNameSlide3='Clip';

            this.headingTextSlide4='Trend in the Payroll';
            this.summaryText4='Analysis of Payroll sector';
            this.descriptionTextSlide4='After evaluating several deals in the business services space over the past couple of years, and analyzing notes from our calls with Deloitte, we have identified a trend that is worth considering. The trend we have noticed is that many small and mid-sized business services companies are struggling to keep up with larger players in the industry, particularly in the areas of technology and innovation.\nSome of the companies we evaluated or ran due diligence on that exhibit this trend include:\n1. Acme Business Services - A small BPO company that specializes in accounting and finance outsourcing. While Acme had a solid customer base, its technology was outdated and unable to keep up with the larger players in the market.\n2. XYZ Consulting - A mid-sized consulting firm that offered a range of business services. Despite its strong reputation and expertise, XYZ Consulting was struggling to stay competitive due to its lack of investment in technology and innovation.\n3. Summit Solutions - A small technology consulting firm that specialized in data management and analytics. Summit Solutions had a niche market but was unable to expand its offerings beyond its core competencies due to a lack of investment in R&D.\nOverall, the trend we have spotted in the business services space is that smaller companies are finding it difficult to compete with larger players in the industry. To stay competitive, smaller companies will need to invest more in technology and innovation to differentiate themselves and provide more value to their clients.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Payroll & Benefits Deals",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Leonardo Meza",
                }
            ]
            this.dateSlide4='01/20/2023';
            this.iconNameSlide4='Clip';

            this.headingTextSlide5='Expert Insights';
            this.summaryText5='Summary of Payroll experts on recent market changes';
            this.descriptionTextSlide5='Between 2018-22 there has been a growing trend of companies outsourcing legal services to third-party providers in order to reduce costs and improve efficiency. As a result, there has been a proliferation of LPO providers offering a range of services, from document review to contract management.\nBased on due diligence calls with LPO providers and discussions with experts in the industry, it appears that the market is becoming increasingly crowded, with new entrants entering the space and established players expanding their offerings. In addition, there is a growing trend towards consolidation, as larger providers seek to acquire smaller players in order to gain a competitive advantage.\nAs with the broader business services space, technology is also playing an increasingly important role in the LPO industry. Many providers are investing in artificial intelligence and other advanced technologies to streamline their processes and enhance the value they provide to clients.\nOverall, it appears that the LPO industry is experiencing a similar trend of fragmentation and consolidation as the broader business services space, driven in large part by the ongoing shift towards outsourcing and the growing role of technology in the industry.\n\The consultants at Deloitte have also pointed out that this trend is driven by the need for LPO companies to differentiate themselves in an increasingly crowded market. By offering specialized services, LPO companies can provide greater value to clients and distinguish themselves from competitors.\nSome of the LPO companies we have assessed that are following this trend include:\n• Acme LPO, which specializes in IP (intellectual property) law\n• Smith LPO, which focuses on employment law\n• Johnson LPO, which provides services in the area of healthcare law';
            this.pillsSlide5 = [
                {
                    id: '1',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Payroll & Benefits Deals",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Richard Fisher",
                }
            ]
            this.dateSlide5='01/15/2023';
            this.iconNameSlide5='Clip';
        }


        else if(this.recordId=='a0F8c00000jfUxkEAE') { 
            this.headingTextSlide1='Finance Review';
            this.summaryText1 = '';
            this.descriptionTextSlide1='Financial Performance: This would involve an analysis of the company\'s historical financial data, including revenue, profit margins, cash flows, and EBITDA (earnings before interest, taxes, depreciation, and amortization). They would also look at financial trends and growth rates. Financial Position: This would involve an analysis of the company\'s balance sheet, including its assets, liabilities, and equity. The finance department would look at the company\'s capital structure, liquidity ratios (like the current ratio or quick ratio), and solvency ratios (like the debt to equity ratio). Valuation: The finance department would typically conduct a valuation of the company using methods such as Discounted Cash Flow (DCF), Price to Earnings (P/E) ratio, or other valuation methods as applicable. Capital Investment Analysis: If the company is considering an acquisition or a significant investment in another company, the finance department would typically conduct a capital budgeting analysis. This could include a Net Present Value (NPV) or Internal Rate of Return (IRR) analysis to estimate the potential return on the investment. Risk Analysis: The finance department would typically conduct a risk analysis, which could include a sensitivity analysis or scenario analysis. This would involve assessing the potential impact of different risks on the company\'s financial performance. Synergies and Cost Savings: In case of a potential acquisition, the finance team would also try to quantify the potential financial synergies and cost savings. This could include operational efficiencies, cost savings due to economies of scale, or increased revenues due to cross-selling opportunities. Integration Costs: In case of a potential acquisition, they would also estimate the costs of integrating the two companies, including any necessary restructuring costs, IT integration costs, or other related expenses. Impact on Mediq\'s Financials: They would also assess the impact of the potential investment on Mediq\'s own financials. This could include the impact on earnings per share, return on investment, debt levels, and other key financial metrics.';
            this.pillsSlide1 = [
            
            ]
            this.dateSlide1='03/24/2023';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide1='Clip';

            this.headingTextSlide2='Legal feedback';
            this.summaryText2='';
            this.descriptionTextSlide2='Contractual Obligations and Liabilities: The legal team would review the target company\'s existing contracts with suppliers, customers, employees, and other third parties to understand any obligations, restrictions, or liabilities that may affect the investment or acquisition. Regulatory Compliance: The legal department would review the target company\'s compliance with relevant laws and regulations. This could include things like data protection and privacy laws, environmental regulations, labor laws, and industry-specific regulations. Any non-compliance could pose a legal and financial risk. Intellectual Property: The legal team would assess the target company\'s intellectual property assets (patents, trademarks, copyrights, etc.), their validity, and any potential disputes or infringements. Intellectual property could be a significant part of the company\'s value, especially for tech or pharmaceutical companies. Legal Disputes: The legal department would look into any ongoing or potential legal disputes involving the target company. This could include things like litigation, arbitration, or regulatory investigations. Corporate Structure and Governance: The legal team would review the target company\'s corporate structure and governance. This could include things like the company\'s articles of incorporation, bylaws, and shareholder agreements. Due Diligence Process: The legal team would oversee the legal due diligence process, ensuring that all relevant legal documents and records are reviewed and any potential legal issues are identified. Transaction Structure and Documents: In case of an acquisition, the legal department would also be involved in structuring the transaction and drafting or reviewing the transaction documents. This could include things like the letter of intent, the purchase agreement, and any related documents. Legal Risks: Finally, the legal team would assess any potential legal risks associated with the investment or acquisition and provide advice on how to mitigate these risks.';
            this.pillsSlide2 = [
            ]
            this.dateSlide2='01/05/2023';
            this.iconNameSlide2='Clip';

            this.headingTextSlide3='Operations';
            this.summaryText3='';
            this.descriptionTextSlide3='Supply Chain and Logistics: They would assess how efficient and reliable the company\'s supply chain is. Any supply chain vulnerabilities can have significant impacts on the company\'s ability to deliver its products or services. Product/Service Delivery: They would evaluate how well the company can deliver its products or services. This includes looking at the quality of the products or services, as well as the company\'s capacity to meet demand. Operational Efficiency: They would examine how efficient the company\'s operations are. This includes looking at things like the company\'s operational costs, productivity levels, and use of technology. Facilities and Equipment: They would look at the condition and suitability of the company\'s facilities and equipment. If the company\'s facilities or equipment are outdated or in poor condition, it could require significant investment to upgrade or replace them. Operational Risks: They would assess any operational risks that could affect the company\'s ability to operate smoothly. This could include things like the risk of equipment failure, supply chain disruptions, or labor shortages.';
            this.pillsSlide3 = [
                
            ]
            this.dateSlide3='12/22/2022';
            this.iconNameSlide3='Clip';

            this.headingTextSlide4='IT';
            this.summaryText4='';
            this.descriptionTextSlide4='Technology Stack: The IT team would evaluate the technology stack used by the target companies. This includes the platforms, tools, and programming languages they use, and whether these are up-to-date, secure, and efficient. Infrastructure: They would review the company\'s IT infrastructure, including hardware, networks, databases, and servers. A robust, scalable, and reliable IT infrastructure is important for most modern businesses. Cybersecurity: The IT department would assess the company\'s cybersecurity measures. This includes how they protect their data and systems from cyber threats, and whether they are in compliance with relevant data protection laws and regulations. Data Management: The IT team would look at how the company manages its data. This includes how they collect, store, process, and use data, and whether they do this in a way that is secure, efficient, and compliant with laws and regulations. Software and Applications: The IT department would review the software and applications used by the company, and whether they are up-to-date, secure, and efficient. They would also look at how well these integrate with other systems. Digital Capabilities: The IT team would assess the company\'s digital capabilities, such as e-commerce, digital marketing, and other digital services. This is particularly important for tech-focused companies or those in digital-intensive industries. IT Strategy: The IT department would assess whether the company has a clear and effective IT strategy, and whether this aligns with their overall business strategy.';
            this.pillsSlide4 = [
                
            ]
            this.dateSlide4='03/20/2022';
            this.iconNameSlide4='Clip';

            this.headingTextSlide5='HR';
            this.summaryText5='';
            this.descriptionTextSlide5='Culture Compatibility: The HR team would evaluate the culture of the target company. Culture compatibility can greatly influence the success of an investment or acquisition, as significant cultural differences can lead to misunderstandings, reduced morale, and higher employee turnover. Talent Assessment: The HR department would evaluate the quality and depth of talent in the target company. This includes assessing the skills, experiences, and capabilities of the leadership team and key employees. Employee Engagement and Satisfaction: HR would review data on employee engagement and satisfaction, if available. High levels of engagement and satisfaction can be indicators of a positive work environment and effective management. Compensation and Benefits: The HR team would review the target company\'s compensation and benefits programs. Differences in compensation and benefits can lead to issues during the integration process, and it\'s important to understand these up front. Labor Relations: If the target company has a unionized workforce, HR would review the company\'s labor relations, including any existing or potential labor disputes. Training and Development: HR would evaluate the training and development programs of the target company. This includes assessing the quality of onboarding programs, continuous learning opportunities, and career development programs. Succession Planning: HR would also look at the target company\'s succession planning for key roles. Effective succession planning can be an indicator of a well-run company and can also help to reduce risk. Workforce Planning: HR would consider the company\'s workforce planning strategy, including how it aligns with the company\'s business strategy, and how effectively the company has been able to fill key roles.';
            this.pillsSlide5 = [
               
            ]
            this.dateSlide5='03/15/2021';
            this.iconNameSlide5='Clip';
        }


        else if(this.recordId=='a0p8c000007rkt5AAA') { 
            this.headingTextSlide1='Finance Review';
            this.summaryText1 = '';
            this.descriptionTextSlide1='Financial Performance: This would involve an analysis of the company\'s historical financial data, including revenue, profit margins, cash flows, and EBITDA (earnings before interest, taxes, depreciation, and amortization). They would also look at financial trends and growth rates. Financial Position: This would involve an analysis of the company\'s balance sheet, including its assets, liabilities, and equity. The finance department would look at the company\'s capital structure, liquidity ratios (like the current ratio or quick ratio), and solvency ratios (like the debt to equity ratio). Valuation: The finance department would typically conduct a valuation of the company using methods such as Discounted Cash Flow (DCF), Price to Earnings (P/E) ratio, or other valuation methods as applicable. Capital Investment Analysis: If the company is considering an acquisition or a significant investment in another company, the finance department would typically conduct a capital budgeting analysis. This could include a Net Present Value (NPV) or Internal Rate of Return (IRR) analysis to estimate the potential return on the investment. Risk Analysis: The finance department would typically conduct a risk analysis, which could include a sensitivity analysis or scenario analysis. This would involve assessing the potential impact of different risks on the company\'s financial performance. Synergies and Cost Savings: In case of a potential acquisition, the finance team would also try to quantify the potential financial synergies and cost savings. This could include operational efficiencies, cost savings due to economies of scale, or increased revenues due to cross-selling opportunities. Integration Costs: In case of a potential acquisition, they would also estimate the costs of integrating the two companies, including any necessary restructuring costs, IT integration costs, or other related expenses. Impact on Mediq\'s Financials: They would also assess the impact of the potential investment on Mediq\'s own financials. This could include the impact on earnings per share, return on investment, debt levels, and other key financial metrics.';
            this.pillsSlide1 = [
            
            ]
            this.dateSlide1='03/24/2023';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide1='Clip';

            this.headingTextSlide2='Legal feedback';
            this.summaryText2='';
            this.descriptionTextSlide2='Contractual Obligations and Liabilities: The legal team would review the target company\'s existing contracts with suppliers, customers, employees, and other third parties to understand any obligations, restrictions, or liabilities that may affect the investment or acquisition. Regulatory Compliance: The legal department would review the target company\'s compliance with relevant laws and regulations. This could include things like data protection and privacy laws, environmental regulations, labor laws, and industry-specific regulations. Any non-compliance could pose a legal and financial risk. Intellectual Property: The legal team would assess the target company\'s intellectual property assets (patents, trademarks, copyrights, etc.), their validity, and any potential disputes or infringements. Intellectual property could be a significant part of the company\'s value, especially for tech or pharmaceutical companies. Legal Disputes: The legal department would look into any ongoing or potential legal disputes involving the target company. This could include things like litigation, arbitration, or regulatory investigations. Corporate Structure and Governance: The legal team would review the target company\'s corporate structure and governance. This could include things like the company\'s articles of incorporation, bylaws, and shareholder agreements. Due Diligence Process: The legal team would oversee the legal due diligence process, ensuring that all relevant legal documents and records are reviewed and any potential legal issues are identified. Transaction Structure and Documents: In case of an acquisition, the legal department would also be involved in structuring the transaction and drafting or reviewing the transaction documents. This could include things like the letter of intent, the purchase agreement, and any related documents. Legal Risks: Finally, the legal team would assess any potential legal risks associated with the investment or acquisition and provide advice on how to mitigate these risks.';
            this.pillsSlide2 = [
            ]
            this.dateSlide2='01/05/2023';
            this.iconNameSlide2='Clip';

            this.headingTextSlide3='Operations';
            this.summaryText3='';
            this.descriptionTextSlide3='Supply Chain and Logistics: They would assess how efficient and reliable the company\'s supply chain is. Any supply chain vulnerabilities can have significant impacts on the company\'s ability to deliver its products or services. Product/Service Delivery: They would evaluate how well the company can deliver its products or services. This includes looking at the quality of the products or services, as well as the company\'s capacity to meet demand. Operational Efficiency: They would examine how efficient the company\'s operations are. This includes looking at things like the company\'s operational costs, productivity levels, and use of technology. Facilities and Equipment: They would look at the condition and suitability of the company\'s facilities and equipment. If the company\'s facilities or equipment are outdated or in poor condition, it could require significant investment to upgrade or replace them. Operational Risks: They would assess any operational risks that could affect the company\'s ability to operate smoothly. This could include things like the risk of equipment failure, supply chain disruptions, or labor shortages.';
            this.pillsSlide3 = [
                
            ]
            this.dateSlide3='12/22/2022';
            this.iconNameSlide3='Clip';

            this.headingTextSlide4='IT';
            this.summaryText4='';
            this.descriptionTextSlide4='Technology Stack: The IT team would evaluate the technology stack used by the target companies. This includes the platforms, tools, and programming languages they use, and whether these are up-to-date, secure, and efficient. Infrastructure: They would review the company\'s IT infrastructure, including hardware, networks, databases, and servers. A robust, scalable, and reliable IT infrastructure is important for most modern businesses. Cybersecurity: The IT department would assess the company\'s cybersecurity measures. This includes how they protect their data and systems from cyber threats, and whether they are in compliance with relevant data protection laws and regulations. Data Management: The IT team would look at how the company manages its data. This includes how they collect, store, process, and use data, and whether they do this in a way that is secure, efficient, and compliant with laws and regulations. Software and Applications: The IT department would review the software and applications used by the company, and whether they are up-to-date, secure, and efficient. They would also look at how well these integrate with other systems. Digital Capabilities: The IT team would assess the company\'s digital capabilities, such as e-commerce, digital marketing, and other digital services. This is particularly important for tech-focused companies or those in digital-intensive industries. IT Strategy: The IT department would assess whether the company has a clear and effective IT strategy, and whether this aligns with their overall business strategy.';
            this.pillsSlide4 = [
                
            ]
            this.dateSlide4='03/20/2022';
            this.iconNameSlide4='Clip';

            this.headingTextSlide5='HR';
            this.summaryText5='';
            this.descriptionTextSlide5='Culture Compatibility: The HR team would evaluate the culture of the target company. Culture compatibility can greatly influence the success of an investment or acquisition, as significant cultural differences can lead to misunderstandings, reduced morale, and higher employee turnover. Talent Assessment: The HR department would evaluate the quality and depth of talent in the target company. This includes assessing the skills, experiences, and capabilities of the leadership team and key employees. Employee Engagement and Satisfaction: HR would review data on employee engagement and satisfaction, if available. High levels of engagement and satisfaction can be indicators of a positive work environment and effective management. Compensation and Benefits: The HR team would review the target company\'s compensation and benefits programs. Differences in compensation and benefits can lead to issues during the integration process, and it\'s important to understand these up front. Labor Relations: If the target company has a unionized workforce, HR would review the company\'s labor relations, including any existing or potential labor disputes. Training and Development: HR would evaluate the training and development programs of the target company. This includes assessing the quality of onboarding programs, continuous learning opportunities, and career development programs. Succession Planning: HR would also look at the target company\'s succession planning for key roles. Effective succession planning can be an indicator of a well-run company and can also help to reduce risk. Workforce Planning: HR would consider the company\'s workforce planning strategy, including how it aligns with the company\'s business strategy, and how effectively the company has been able to fill key roles.';
            this.pillsSlide5 = [
               
            ]
            this.dateSlide5='03/15/2021';
            this.iconNameSlide5='Clip';
        }

        else if(this.recordId=='a0p8c00000BnT8oAAF' || this.recordId=='a0p8c000007szbXAAQ') { 
            this.headingTextSlide1='Buyout Update';
            this.summaryText1 = '';
            this.descriptionTextSlide1='RM’s are seeing positive interest from investors based in the US and Asia, while EU investors are mixed. \n\n Seems most of the money will come from the US and Asia with weak investment from EU.\n\n Will communicate with the RM in EU to dig deeper on the reasons why interest is low and report back.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Management Overview",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Laura Coquis",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Mihir Kothari",
                }
                
            
            ]
            this.dateSlide1='03/24/2023';
            //this.assignedto='Robert Lozano';
            this.iconNameSlide1='Clip';

            this.headingTextSlide2='Emerging Tech Fund';
            this.summaryText2='';
            this.descriptionTextSlide2='Investor community is sending mixed signals.\n\nInvestors with technical backgrounds express lots of interest and want to learn more about our strategy. There is a strong pipeline of investors, but the movement of the pipeline is slower than expected. While some of it can be attributable to the market turbulence, the RMs are running into more risk and governance related compliance issues with some of the larger pension funds. It is a time consuming process, with lots of internal approvals needed before the response can be submitted back to the investors\n\nInvestors that don’t invest in technology or technology expertise think the fund is too risky due to recent Crypto news, exposure to money-laundering, and other funds closing.\n\nI think we need to enable the RM’s with additional materials to educate non-technical investors on the strategy and bring in an expert they can use to educate themselves and the investors. In addition, a larger support team is needed that can take over the administrative tasks from the RMs. This will allow an RM to focus their time more on selling related activities';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Management Overview",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Laura Coquis",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Mihir Kothari",
                }
            ]
            this.dateSlide2='01/05/2023';
            this.iconNameSlide2='Clip';

            this.headingTextSlide3='Investor Insights';
            this.summaryText3='';
            this.descriptionTextSlide3='Hey Christine,\n\nFound some interesting insights from recent meetings with Investors.\n\nCalSTRS\n\nMargot indicate that their appetite for Co-Investments has increased, they\'re main interest is in manufacturing, retail, real estate and transportation.\n\nHandrymon\n\nJermone indicated that they\'re starting to look for additional returns by doing Co-Investments in Tech companies.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Scott Goldchain",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Christine Wilkinson",
                }
            ]
            this.dateSlide3='12/22/2022';
            this.iconNameSlide3='Clip';

            this.headingTextSlide4='US Report';
            this.summaryText4='';
            this.descriptionTextSlide4='The US RM team have been interacting with 70% of our US investor base. We’re currently pitching 15 different products with 12 products moving through the fundraising process with low declines and overwhelmingly positive feedback from meetings and calls.\nThree of the 15 products that are getting little interest seems to stem from the strategy, Pre-IPO and Asian / Chinese Investment focus. We need to evaluate internally what we would expect from offering these types of funds to our US based Investor, since the winds seem to be blowing in the opposite direction.\nWe are also seeing a marked shift overall across the investors as they are looking to put more money into the alternative market. That is reflecting in larger ticket sizes especially from the public pension funds.\nAnother trend we are seeing is the reliance on investment consultants, especially the larger institutional investors. These investors use consultants for both strategic as well as execution services. This has provided a bit of a challenge for us since we have traditionally maintained relationships directly with investors. RMs currently do not have any outreach or communication strategy for consultants. While the strong market has mitigated that risk, we will need to invest in these consulting relationships seriously to be able to manage this in the long run';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Management Overview",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Laura Coquis",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:user',
                    pillsLabel: "Mihir Kothari",
                }
            ]
            this.dateSlide4='03/20/2022';
            this.iconNameSlide4='Clip';

            this.headingTextSlide5='Blockchain Fund';
            this.summaryText5='';
            this.descriptionTextSlide5='Market response has been mixed after speaking to multiple existing investors about our new Blockchain product.\n\nMajority of investors are confused about the technology and how it\'s different from bitcoin. People who have good technical background seem bullish and want to learn more.\n\nThe firms that are confused on the technology need some educating on the fund\'s strategy, the underlying technology, and the capaiblities beyond crypto.';
            this.pillsSlide5 = [
                {
                    id: '1',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Scott Goldchain",
                }
            ]
            this.dateSlide5='03/15/2021';
            this.iconNameSlide5='Clip';
        }


        

        
     }

     closeModal() {
         // to close modal set isModalOpen tarck value as false
         this.isModalOpenview = false;
        // let sectmodal = this.template.querySelector(".slds-modal");
        // let bodyClose = sectmodal.closest('body');
        // bodyClose.style.overflow = "auto";
        // console.log(bodyClose,'bodyClose');

        /* for caousel reset*/
        this.currentindexno = 0; 
        this.i = 0;
        this.getdisabled = false;
        this.prevdisableButton = false;
        this.currentindex = 0;
       
         /* for caousel reset*/  
    }
  
    redirecttopage(){
        window.open("https://www.google.com", '_blank'); 
    }
    
    handleNoteClickTaskview(event){ 
        //  console.log("hello")
        //  const objChild = this.template.querySelector('c-add-Notes-Popup');
        //  objChild.openModal();
        //  this.isModalOpenview = false;
          // to close modal set isModalOpen tarck value as false
          this.isModalOpenview = false;
          this.currentindexno = 0; 
          this.i = 0;
          this.getdisabled = false;
          this.prevdisableButton = true;
          this.currentindex = 0;
          let ev = new CustomEvent('childmethod', 
             {detail : this.isModalOpenview}
            );
            this.dispatchEvent(ev);
    }
    /* Carousel*/ 
     currentindexno = 0; 
     
     @track getdisabled = false;
     @track prevdisableButton = false;
     @track currentindex = 0;
     
     nextslide(event){  
         let items= this.template.querySelectorAll('.slds-carousel__panel');
         this.i = (this.i+1);
         console.log("this.i",  this.i);
         console.log("items.length", items.length);
         //alert(items.length);
        //  if (items.length -2 < this.i) {
        //     //  this.i = 0
        //      this.getdisabled = true;
            
        //  }
         console.log(">>> A N ", this.i);
         if(items.length == this.i){ // value is true 
            this.getdisabled = true;
         }else{
            this.getdisabled = false;
         }
         items.forEach(item => {
            item.classList.remove('active')
        })
         if(items.length >= this.i ){
            //  items[this.i].classList.add('active');
            //  items[this.i-1].classList.add('hideextraslide');
            //  items[this.i].classList.remove('hideextraslide');            
         }this.setCurrentSlide(++this.currentSlide);
         this.prevdisableButton = false;
         
     }
     prevslide(event){
         let items= this.template.querySelectorAll('.slds-carousel__panel');
         this.i = (this.i-1);
         console.log('Previous Slide',this.i);
         console.log(">>> A N prev", this.i);
         if(1 == this.i){ // value is true 
            this.prevdisableButton = true;
         }else{
            this.prevdisableButton = false;
         }
        //  items.forEach(item => {
        //     item.classList.remove('active');
        //  })
         
         if(items.length >= this.i+1 ){
            //  items[this.i].classList.remove('active');
            //  items[this.i].classList.remove('hideextraslide');
            //  items[this.i+1].classList.add('hideextraslide' );
             
         }this.setCurrentSlide(--this.currentSlide);
         this.getdisabled = false;
     }
    /* Carousel*/ 
    filesDisplayclick(event){
        this.filesDisplay = true;
     }
    
     renderedCallback(){
         const style = document.createElement('style');
         style.innerText = `.arrowBtn .slds-button__icon{
            height: 30px;
            width: 30px;
         }
         .arrowBtn .slds-button:focus{
            box-shadow:none !important;
            border:none !important;
            outline: none!important;
         } 
         .slds-pill__remove{
            display:none;
         }`;
         try {
             this.template.querySelector('.arrowBtn').appendChild(style);
         } catch (err) {
             console.log(err)
         }
     }
}
// jagriti 11 -  nov