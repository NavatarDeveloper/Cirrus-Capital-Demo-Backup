import { LightningElement, track, api } from 'lwc';
import standardClpDoc from '@salesforce/resourceUrl/standardClpDoc';

export default class ViewMeetingCallEmailPopCarousalHF extends LightningElement {
    standardClpDoc_file = standardClpDoc;
    @api recordId;
    @track isModalOpenview = false;
    @track mySlideV
    @track filesDisplay = false;

    @api
     openModal(text) {
         // to open modal set isModalOpen tarck value as true
        this.isModalOpenview = true;



    //  For Firm - Goldman Sachs Group record

        if(this.recordId == '0038c00003WG2n4AAD' || this.recordId=='a1Z8c00000K28zmEAB'|| this.recordId=='a1Y8c00000FfQuOEAV') {
            this.headingTextSlide1='Call with Lindsay McCraken';
            this.descriptionTextSlide1='';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Goldman Sachs",
                },
                {
                    id: '2',

                    pillsIcon: 'standard:contact',
                    pillsLabel: "The D.E. Shaw Group",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Renewable Revolution",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "NorthWind Energy Corp.",
                }
            ]
            this.dateSlide1='05/12/2024';
            this.assignedto='Eric Davison';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Strategic Opportunity in BioFuture Healthcare Convertible Bonds';
            this.descriptionTextSlide2='From: Emily White (Morgan Stanley) To: Michael Johnson (Sculptor Capital Management) Subject: Strategic Opportunity in BioFuture Healthcare Convertible Bonds Body: Hi Michael, The healthcare sector is poised for significant innovations, and BioFuture\'s latest offering in convertible bonds presents a valuable entry point. Their focus on pioneering healthcare technologies could yield high returns. We suggest a deep dive into this opportunity soon. Regards, Emily White, Morgan Stanley';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Morgan Stanley",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Sculptor Capital Management",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Health Innovate",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "BioFuture Healthcare Convertible Bonds",
                }
            ]
            this.dateSlide2='01/04/2023';
            this.assignedto2='Shawn Travis';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Tech Frontier: Invest in Quantum Computing Co. Futures';
            this.descriptionTextSlide3='From: Chris Green (J.P. Morgan) To: Linda Hill (Brookfield Oaktree Holdings) Subject: Tech Frontier: Invest in Quantum Computing Co. Futures Body: Linda, As we scout the horizon of technological advancements, Quantum Computing Co. futures stand out. Their recent breakthroughs in quantum processing speed place them well ahead of competitors. Investing now could secure substantial future benefits. Cheers, Chris Green, J.P. Morgan';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "J.P. Morgan",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Brookfield Oaktree Holdings",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Tech Frontier",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Quantum Computing Co. Futures",
                }
            ]
            this.dateSlide3='12/05/2022';
            this.assignedto3='Eric Davison';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Explore Sustainable Building with EcoBuild Construction Co.';
            this.descriptionTextSlide4='From: Robert Lee (Credit Suisse) To: Sarah Fox (BlackRock) Subject: Explore Sustainable Building with EcoBuild Construction Co. Body: Sarah, In line with our focus on sustainable investment opportunities, EcoBuild Construction Co.\'s approach to eco-friendly building materials presents a promising prospect. Their distressed debt is undervalued, providing a strategic investment point for forward-thinking portfolios. Kind regards, Robert Lee, Credit Suisse';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Credit Suisse",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "BlackRock",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Sustainable Building",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "EcoBuild Construction Co. Distressed Debt",
                }
            ]
            this.dateSlide4='10/15/2022';
            this.assignedto4='Shawn Travis';
            this.iconNameSlide4='Meeting';
        }

        if(this.recordId=='0018c000031nka7AAA') {
            this.headingTextSlide1='Call with Lindsay McCracken';
            this.descriptionTextSlide1='Lindsay called to discuss some trends she is seeing this year. She mentioned that many of our competitors are looking at credit investments in the renewables energy sector. The interest has increased given the global investments in the industry making it a safer bet especially for traditionally riskier options like the BBB and Equity tranches';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Lindsay McCracken",
                },
                {
                    id: '2',

                    pillsIcon: 'standard:account',
                    pillsLabel: "Goldman Sachs",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Renewables Energy",
                }
            ]
            this.dateSlide1='09/03/2024';
            this.assignedto='Eric Davison';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Investing in Renewables';
            this.descriptionTextSlide2='From: Lindsay McCracken To: Eric Davidson Subject: Opportunity in Renewables Body: Hi Eric, Attached are 3 products that you will find interesting. I’ll talk about BRCRED with you tomorrow but in the meantime you should also look at JPCRED and ASPN – I feel both are very good options for their pricing and also offers investors an option to diversify into higher risk credit options';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Lindsay McCracken",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Goldman Sachs",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "BRCRED AAA CLO",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "JCRED AAA CLO",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "ASPN Equity CLO",
                },
                {
                    id: '6',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Renewables Energy",
                }
            ]
            this.dateSlide2='08/10/2024';
            this.assignedto2='Shawn Travis';
            this.iconNameSlide2='Email';

            this.headingTextSlide3='BBB Rated Options';
            this.descriptionTextSlide3='From: Lindsay McCracken To: Eric Davidson Subject: BBB Rated Options Body: Hi Eric,\n\nI am presenting some options to increase your investments in credit products.\n\nThese CLOs like ASPN, BRCRED are being actively pursued by investors looking to diversify their portfolio, These are a good option for anyone who wants to take on higher risk investments';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Lindsay McCracken",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Goldman Sachs",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "BRCRED BBB CLO",
                }
            ]
            this.dateSlide3='03/22/2024';
            this.assignedto3='Eric Davison';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='AA product';
            this.descriptionTextSlide4='From: Lindsay McCracken To: Eric Davidson Subject: BBB Rated Options Body: Hi Eric,\n\nSending you a BCRED AA option that you should consider. The underlying assets are in the energy sector providing stability and lowering the risk, making this an attractive investment option. Please let me know if you’d like to discuss';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Lindsay McCracken",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Goldman Sachs",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "BRCRED AA CLO",
                }
            ]
            this.dateSlide4='03/01/2024';
            this.assignedto4='Shawn Travis';
            this.iconNameSlide4='Email';
        }

        if(this.recordId=='a1Y8c00000EcDQSEA3') {
            this.headingTextSlide1='Discuss investment opportunities';
            this.descriptionTextSlide1='Met with Margot and Harry to discuss the portfolio of opportunities. Allianz is looking to diversify their risk portfolio. We mentioned that the credit market may be a good option. And since they don’t want to take excessive risk, some of the AAA products like BCRED and VSTQ might be worth looking into';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Allianz",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "BRCRED AAA CLO",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "VSTQ AAA CLO",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Renewables Energy",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Top AAA Credit Products",
                }
                
               
            ]
            this.dateSlide1='07/05/2024';
            this.assignedto='Eric Davison';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Catch up Call';
            this.descriptionTextSlide2='Spoke with Suzie as part of our quarterly catchup. She mentioned that there has been an uptick in the energy sector, especially renewables. There is a surge of good AAA products expected in the market later this year. She said she will be sending me information about BRCRED and that I should seriously consider it';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Barclays",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "BCRED AAA CLO",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Renewables Energy",
                }
            ]
            this.dateSlide2='03/08/2023';
            this.assignedto2='Shawn Travis';
            this.iconNameSlide2='Call';

            this.headingTextSlide3='Opportunity in Renewables';
            this.descriptionTextSlide3='From: Suzie Patterson To: Eric Davidson Subject: Opportunity in Renewables Body: Hi Eric, Attached are 3 products that you will find interesting. I’ll talk about BRCRED with you tomorrow but in the meantime you should also look at JPCRED and ASPN – I feel both are very good options for their pricing and also offers investors an option to diversify into higher risk credit options';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Barclays",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "BCRED AAA CLO",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "ASPN Equity CLO",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "IGPX BBB CLO",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Renewables Energy",
                }
            ]
            this.dateSlide3='06/04/2024';
            this.assignedto3='Eric Davison';
            this.iconNameSlide3='Email';

            this.headingTextSlide4='Investment Decision';
            this.descriptionTextSlide4='Met with Tim, Scott and Amy to go over their questions regarding investing in BRCRED. Calstrs was considering this along with their investment in Cirrus Fund IV. They have a new compliance requirement for which they need additional information. That is the only hold up since the investment has been approved by the IC';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Calstrs",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "BRCRED AAA CLO",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "Cirrus IR Fund IV",
                }
            ]
            this.dateSlide4='5/05/2024';
            this.assignedto4='Shawn Travis';
            this.iconNameSlide4='Meeting';
        }


        if(this.recordId=='0018c0000340jL6AAI') {
            this.headingTextSlide1='Allianz – Quarterly Catchup';
            this.descriptionTextSlide1='Met with Margot and Harry to discuss the portfolio of opportunities. Allianz is looking to diversify their risk portfolio. We mentioned that the credit market may be a good option. And since they don’t want to take excessive risk, some of the AAA products like BCRED might be worth looking into.\n\nMargot also mentioned that Cambridge is advising them on their fund investment decisions. They will get back to us about Cirrus Fund IV shortly';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Harry Keiley",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Allianz",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom34',
                    pillsLabel: "Cirrus Fund IV",
                },
                {
                    id: '6',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "BRCRED AAA CLO",
                }
            ]
            this.dateSlide1='09/03/2024';
            this.assignedto='Leonardo Meza';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Allianz – Discuss Fund III and Fund IV';
            this.descriptionTextSlide2='Had a productive call with Margot at Allianz\n\nMain discussion points:\n\n• We discussed Cirrus Fund III performance\n• We then discussed their possible commitment to Cirrus Fund IV\n\nMargot was happy with the performance of Fund III while had some concerns that there was too much exposure to the renewables sector.\n\nWe then discussed their commitment to Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they’ve finished reviewing the first set of documents. Margot they they’re getting close to their allocation limits for private equity and needs to decide how much they can commit.\n\nThe meeting ran over – most likely they will schedule a follow up next month';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cirrus IR Fund III",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cirrus IR Fund IV",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Allianz India",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                }
            ]
            this.dateSlide2='08/10/2024';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Discussion on Portfolio';
            this.descriptionTextSlide3='Had a broad discussion with Margot and the risk team about portfolio diversification strategies and how we could assist their team. We presented the option to increase their investments in credit products to balance their traditional fund investments.\nThey had several questions about the higher risk CLO options especially the BBB rated ones. We presented a few CLOs like ASPN, BRCRED and went over the structure and the risk profiles. ';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tim Washington",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Derek Stone",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Allianz",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "BRCRED BBB CLO",
                },
                {
                    id: '6',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "ASPN BBB CLO",
                }
            ]
            this.dateSlide3='03/22/2024';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Allianz - Investment Opportunities';
            this.descriptionTextSlide4='Met with Margot to go over their questions regarding investing in Cirrus Fund III. Calstrs was considering this along with their investment in Cirrus Fund IV. They have a new compliance requirement for which they need additional information. That is the only hold up since the investment has been approved by the IC';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Allianz",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom34',
                    pillsLabel: "Cirrus Fund III",
                }
            ]
            this.dateSlide4='03/01/2024';
            this.iconNameSlide4='Email';
        }


        if(this.recordId=='a1Y8c00000EcDQTEA3') {
            this.headingTextSlide1='Quarterly Catchup with Calstrs';
            this.descriptionTextSlide1='';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "California State Teachers' Retirement System",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Tiffany Black",
                }
            ]
            this.dateSlide1='03/08/2023';
            this.assignedto='Leonardo Meza';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Discuss Fund IV and Fund III';
            this.descriptionTextSlide2='Had a productive call with Margot at CalSTRS team Main discussion points: • We discussed Cirrus IR Fund III performance • We then discussed their possible commitment to Cirrus IR Fund IV Margot was happy with the performance of Fund III while had some concerns that there was too much exposure to the renewables sector. We then discussed their commitment to Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they’ve finished reviewing the first set of documents. Margot they they’re getting close to their allocation limits for private equity and needs to decide how much they can commit. The meeting ran over – most likely they will schedule a follow up next month';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "California State Teachers' Retirement System",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom34',
                    pillsLabel: "Cirrus IR Fund III",
                },
                {
                    id: '6',
                    pillsIcon: 'custom:custom34',
                    pillsLabel: "Cirrus IR Fund IV",
                }
            ]
            this.dateSlide2='01/10/2023';
            this.iconNameSlide2='Meeting';
            this.assignedto2='Leonardo Meza';

            this.headingTextSlide3='PPM Update';
            this.descriptionTextSlide3='Met with John and went over his questions about the PPM. He mentioned that Dartmouth has been increasingly focused on ESG investments and had lots of questions about our investment strategy';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "John Stone",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Dartmouth College Endowment",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom34',
                    pillsLabel: "Cirrus IR Fund IV",
                }
            ]
            this.dateSlide3='08/08/2022';
            this.iconNameSlide3='Meeting';
            this.assignedto3='Leonardo Meza';

            this.headingTextSlide4='Presentation to KPPA';
            this.descriptionTextSlide4='Met the investment committee headed by Maggie Smalls. We went over our deck that we had created in preparation for the meeting. The committee was engaged throughout and had many questions';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Maggie Smalls",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Kentucky Public Pensions Authority",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom34',
                    pillsLabel: "Cirrus IR Fund IV",
                }
            ]
            this.dateSlide4='07/20/2022';
            this.iconNameSlide4='Email';
            this.assignedto4='Leonardo Meza';
        }

        if(this.recordId=='a0p8c00000Bd6TtAAJ') {
            this.headingTextSlide1='Discuss investment opportunities';
            this.descriptionTextSlide1='Met with Margot and Harry to discuss the portfolio of opportunities. Allianz is looking to diversify their risk portfolio. We mentioned that the credit market may be a good option. And since they don’t want to take excessive risk, some of the AAA products like BCRED and VSTQ might be worth looking into';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Harry Keiley",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Allianz",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "BRCRED AAA CLO",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "VSTQ AAA CLO",
                },
                {
                    id: '6',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Renewables Energy",
                },
                {
                    id: '7',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Top AAA Credit Products",
                }
            ]
            this.dateSlide1='07/05/2024';
            this.assignedto='Leonardo Meza';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Catch up Call';
            this.descriptionTextSlide2='Spoke with Suzie as part of our quarterly catchup. She mentioned that there has been an uptick in the energy sector, especially renewables. There is a surge of good AAA products expected in the market later this year. She said she will be sending me information about BRCRED and that I should seriously consider it';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Suzie Patterson",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Barclays",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "BCRED AAA CLO",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Renewables Energy",
                }
            ]
            this.dateSlide2='06/25/2024';
            this.iconNameSlide2='Call';
            this.assignedto2='Leonardo Meza';

            this.headingTextSlide3='Opportunity in Renewables';
            this.descriptionTextSlide3='From: Suzie Patterson To: Eric Davidson Subject: Opportunity in Renewables Body: Hi Eric, Attached are 3 products that you will find interesting. I’ll talk about BRCRED with you tomorrow but in the meantime you should also look at JPCRED and ASPN – I feel both are very good options for their pricing and also offers investors an option to diversify into higher risk credit options';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Suzie Patterson",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Barclays",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "BCRED AAA CLO",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "ASPN Equity CLO",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "IGPX BBB CLO",
                },
                {
                    id: '6',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Renewables Energy",
                }
            ]
            this.dateSlide3='06/04/2024';
            this.iconNameSlide3='Email';
            this.assignedto3='Leonardo Meza';

            this.headingTextSlide4='Investment Decision';
            this.descriptionTextSlide4='Met with Tim, Scott and Amy to go over their questions regarding investing in BRCRED. Calstrs was considering this along with their investment in Cirrus Fund IV. They have a new compliance requirement for which they need additional information. That is the only hold up since the investment has been approved by the IC';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tim Singer",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Scott Barton",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Amy Dixon",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Calstrs",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "BRCRED AAA CLO",
                },
                {
                    id: '6',
                    pillsIcon: 'custom:custom91',
                    pillsLabel: "Cirrus IR Fund IV",
                }
            ]
            this.dateSlide4='05/05/2024';
            this.iconNameSlide4='Meeting';
            this.assignedto4='Leonardo Meza';
        }



     }

     closeModal() {
         this.isModalOpenview = false;

        /* for caousel reset*/
        this.currentindexno = 0; 
        this.i = 0;
        this.getdisabled = false;
        this.prevdisableButton = false;
        this.currentindex = 0;
       
         /* for caousel reset*/  
    }
    @track baseURL;

    redirecttopage(){
        this.baseURL = window.location.origin + this.standardClpDoc_file; 
        window.open(this.baseURL, '_blank');
    }
    
    handleNoteClickTaskview(event){ 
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
     i = 1;
     @track getdisabled = false;
     @track prevdisableButton = false;
     @track currentindex = 0;
     
     nextslide(event){  
         let items= this.template.querySelectorAll('.slds-carousel__panel');
         this.i = (this.i+1);
         console.log("this.i",  this.i);
         console.log("items.length", items.length);
         if (items.length -2 < this.i) {
             this.getdisabled = true;
            
         }
         console.log(">>> A N ", this.i);
         if(items.length-1  >= this.i){ // value is true 
            this.prevdisableButton = false;
         }else{
            this.getdisabled = true;
         }
         items.forEach(item => {
            item.classList.remove('active')
        })
         if(items.length >= this.i ){
             items[this.i].classList.add('active');
             items[this.i-1].classList.add('hideextraslide');
             items[this.i].classList.remove('hideextraslide');
         }
         this.prevdisableButton = false;
         
     }
     prevslide(){
         let items= this.template.querySelectorAll('.slds-carousel__panel');
         this.i = (this.i-1);
         console.log('Previous Slide',this.i);
         console.log(">>> A N prev", this.i);
         if (0 >= this.i) {
             this.i = 0;
             this.prevdisableButton = true;
             this.getdisabled = false;
         }
         items.forEach(item => {
            item.classList.remove('active');
         })
         
         if(items.length >= this.i+1 ){
             items[this.i].classList.remove('active');
             items[this.i].classList.remove('hideextraslide');
             items[this.i+1].classList.add('hideextraslide' );
             
         }
         this.getdisabled = false;
     }
    /* Carousel*/ 
    filesDisplayclick(event){
        this.filesDisplay = !this.filesDisplay;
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