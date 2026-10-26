import { LightningElement, track, api } from 'lwc';

export default class ViewMeetingCallEmailPopCarousalFirst extends LightningElement {
    @api recordId;
    @track isModalOpenview = false;
    @track mySlideV
    @track filesDisplay = false;

    @api
     openModal(text) {
         // to open modal set isModalOpen tarck value as true
        this.isModalOpenview = true;
        
        if(this.recordId=='0013t00002dRdeQAAS') {
            this.headingTextSlide1='Allianz South Korea – Quarterly Catchup';
            this.descriptionTextSlide1='';
            this.pillsSlide1 = [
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
                    pillsLabel: "Allianz South Korea",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                }
            ]
            this.dateSlide1='03/08/2023';
            this.assignedto='Leonardo Meza';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Allianz India - Discuss Fund IV and Fund III';
            this.descriptionTextSlide2='Had a productive call with Margot at CalSTRS team\n\nMain discussion points:\n\n• We discussed Cirrus IR Fund III performance\n\n• We then discussed their possible commitment to Cirrus IR Fund IV\n\nMargot was happy with the performance of Fund III while had some concerns that there was too much exposure to the renewables sector.\n\nWe then discussed their commitment to Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they’ve finished reviewing the first set of documents. Margot they they’re getting close to their allocation limits for private equity and needs to decide how much they can commit.\n\nThe meeting ran over – most likely they will schedule a follow up next month';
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
            this.dateSlide2='03/08/2023';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Allianz India - Quarterly Performance';
            this.descriptionTextSlide3='From: rfisher@cirruscapitals.com\n To: Margot Wirth [mailto:mwirth@calstrs.com]\n Great.\n Tomorrow at 1pm ET works well. Will send invite now. Look forward to connecting.\n Richard Fisher Partner\n Cirrus Capitals\n O: 310.228.9579 |M: 650.464.0793\n rfisher@cirruscapitals.com <mailto:rfisher@cirruscapitals.com> | www.cirruscapitals.com\n From: Margot Wirth [mailto:mwirth@calstrs.com]\n Sent: Tuesday, October 31, 2017 12:55 PM\n To: Fisher, Richard <rfisher@cirruscapitals.com>\n Subject: RE: Catching Up\n Hi Margot, Good to hear from you. I am free tomorrow before 130pm ET or Thursday afternoon ET. Let me know if any of these times work for you. Look forward to catching up.\n Regards,\n Margot';
            this.pillsSlide3 = [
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
                    pillsLabel: "Allianz India",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Polyzen",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cisive",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                }
            ]
            this.dateSlide3='12/01/2022';
            this.iconNameSlide3='Email';

            this.headingTextSlide4='Allianz Singapore - Investment Opportunities';
            this.descriptionTextSlide4='Met with Margot to discuss our overall performance. Spent the first half of the meeting discussing our portfolio and investment pipeline. Margot was quite interested in the kind of companies we are targeting. She said that they are bring on a new investment officer focused on direct investments. I mentioned Polyzen and Cisive as examples of two innovating companies.\n\nMargot also mentioned that they are talking with Mercer Consulting to assist them with investments next year';
            this.pillsSlide4 = [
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
                    pillsLabel: "Allianz Singapore",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Aksia",
                },
                {
                    id: '7',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "ESG Energy",
                }
            ]
            this.dateSlide4='09/08/2022';
            this.iconNameSlide4='Email';
        } 
        else if(this.recordId=='a0p3t00000Y8hUgAAJ') { 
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
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                }
            ]
            this.dateSlide1='03/08/2023';
            this.assignedto='Leonardo Meza';
            this.iconNameSlide1='Call';

            this.headingTextSlide2='Handrymon / Cirrus IR introduction call';
            this.descriptionTextSlide2='Had a good introductory call with Jerome Flagstaff from Hardymon Family, who is the main point of contact.\nThe products of interest to him are Europe, GP secondaries, Infra, Life Sciences, and Liquid Loans. However, there is no big interest for Cirrus IR Fund IV as they are already fully allocated.\nThere is also no interest for Real Estate, for the same reason.\nThey use Cambridge as an advisor and have a joint investment program in PE together with the Compagnia di San Paolo (managed by Fondaco, Davide Tinelli).\nTo follow up, meeting in Milan at the end of June.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Jerome Flagstaff",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Davide Tinelli",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Cirrus IR Fund III",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Fondaco",
                }
            ]
            this.dateSlide2='08/11/2022';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Discuss Fund IV and Fund III';
            this.descriptionTextSlide3='Had a productive call with Margot at CalSTRS team\n\nMain discussion points:\n\n• We discussed Cirrus IR Fund III performance\n• We then discussed their possible commitment to Cirrus IR Fund IV Margot was happy with the performance of Fund III while had some concerns that there was too much exposure to the renewables sector.\n\nWe then discussed their commitment to Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they’ve finished reviewing the first set of documents. Margot they they’re getting close to their allocation limits for private equity and needs to decide how much they can commit.\nThe meeting ran over – most likely they will schedule a follow up next month';
            this.pillsSlide3 = [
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
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Cirrus IR Fund III",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Cirrus IR Fund IV",
                },
                {
                    id: '5',
                    pillsIcon: 'standard:account',
                    pillsLabel: "California State Teachers' Retirement System, Cambridge Associates",
                }
            ]
            this.dateSlide3='01/10/2022';
            this.iconNameSlide3='Call';

            this.headingTextSlide4='Quarterly Catchup';
            this.descriptionTextSlide4='Attendees:\n- Teddy Hall\n- Gunar\n- Barbara\n- Anette\n\nDiscussion:\n- Ohio Police & Fire Pension Fund invested $40 m in Cirrus IR Fund VIII and are considering a reup for Cirrus IR Fund IV (already in their budget) in 2022.\n- Gunar has resigned for the 1st of October 2022 so hopefully he will be in a position to support us in his new role which will most likely be again on the investment side.\n- The invite was very much appreciated by them and certainly helps to deepen the relationship.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Teddy Hall, , , ",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Gunar",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Babara",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Anette",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Cirrus IR Fund III",
                },
                {
                    id: '6',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Cirrus IR Fund IV",
                }
            ]
            this.dateSlide4='01/10/2022';
            this.iconNameSlide4='Call';
        }
        else if(this.recordId=='0013t00002clcS4AAI') {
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
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                }
            ]
            this.dateSlide1='03/08/2023';
            this.assignedto='Leonardo Meza';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Cirrus : Cambridge Connect';
            this.descriptionTextSlide2='Had a good meeting with Tiffany – she is working with many of our investors including Calstrs. The session was more to educate her on what our investment outlook and plan is for 2023. She was engaged throughout the discussion and had numerous questions for us.\n\nShe also recently got promoted at Cambridge and will be focusing on clients with our $100 million AUM';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                }
            ]
            this.dateSlide2='12/10/2022';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Email: Agenda for our meeting next week';
            this.descriptionTextSlide3='From: rfisher@cirruscapitals.com\nTo: Tiffany Black [mailto:tblack@cambridgeassociates.com]\n\nHi Tiffany,\n\nIn advance of our meeting next week, I am sending you a brief agenda of the topics we would like to cover:\n•	Our perspective / outlook for 2023\n•	New investment strategies\n•	Discussion on common clients\n\nLook forward to meeting you!\n\nRegards,\n\n.Lauren';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                }
            ]
            this.dateSlide3='12/01/2022';
            this.iconNameSlide3='Email';

            this.headingTextSlide4='Quarterly Catchup with Haines';
            this.descriptionTextSlide4='Met with Robert to discuss our overall performance. Kevin from Cambridge also joined the meeting. Spent the first half of the meeting discussing our portfolio and investment pipeline. Robert mentioned that they would be open to some direct investment opportunities next year';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Robert Sinclair",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Kevin Strong",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Haines Family Trust",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                }
            ]
            this.dateSlide4='08/10/2022';
            this.iconNameSlide4='Meeting';
        }
        else if(this.recordId=='a0p3t00000Y8rMwAAJ') {
            this.headingTextSlide1='RAAY Global Investment Update';
            this.descriptionTextSlide1='Lunch with Sadhak and Majet. They indicated that they’re looking to expand their investment in Consumer goods in the South Asian market. They will be a good candidate for our upcoming Mid Market fund. We agreed to follow up in a couple of months with more details of our fund';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Sadhak Bindal",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Majed AlAssaf",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Michael Callahan",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Saudi Arabia's Public Investment",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "ESG - Energy",
                }
            ]
            this.dateSlide1='03/08/2023';
            this.assignedto='Leonardo Meza';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Catchup and Investment Discussion';
            this.descriptionTextSlide2='Zoom call with Reid. Started of with some general catchup and then transitioned to new investments. Reid said that they have a larger allocation for alternative assets for this year. In addition they are also interested in direct investment opportunities';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Reid Spears",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Praveen Joynathsing",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:acount',
                    pillsLabel: "George Kaiser Family Foundation",
                }
            ]
            this.dateSlide2='03/08/2023';
            this.iconNameSlide2='Call';

            this.headingTextSlide3='Quarterly catchup with Calstrs';
            this.descriptionTextSlide3='Sonali and I met with Margot and Tiffany at their office in Mumbai. This was the first in-person meeting with them (previous discussions had been over Zoom). Margot mentioned that their allocation to Private Equity investments will be increased to $200 million and they are looking to commit to most of that amount this year';
            this.pillsSlide3 = [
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
                    pillsLabel: "California State Teachers' Retirement System",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Cirrus IR Fund IV",
                }
            ]
            this.dateSlide3='03/08/2023';
            this.iconNameSlide3='Call';

            this.headingTextSlide4='Premji Invest / Cirrus Introductory Call';
            this.descriptionTextSlide4='Had a good introductory call with Jerome, our main point of contact at Premji Invest. We gave a background about our firm, our investment philosophy, fund performance and some of the funds we have launched specifically for the India market. Jerome mentioned that while they had primarily been focused on co-investments in the past, they are now actively looking to invest into private equity funds';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Teddy Hall",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Gunar",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Babara",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Anette",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Cirrus IR Fund III",
                },
                {
                    id: '6',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Fondaco",
                },
                {
                    id: '7',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Davide Tinelli",
                }
            ]
            this.dateSlide4='11/08/2022';
            this.iconNameSlide4='Meeting';
        }

        else if(this.recordId == 'a0p3t00000e9yQxAAI') {
            this.headingTextSlide1='Meeting with RAAY Global Investments regarding Cirrus IR Real Estate IV';
            this.descriptionTextSlide1='RAAY Global Investments showed a strong interest in the diverse portfolio of Cirrus IR Real Estate IV and discussed potential investment amounts.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Global Investors",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "RAAY Global Investments",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cirrus IR Real Estate IV",
                }
            ]
            this.dateSlide1='03/08/2023';
            this.assignedto='Leonardo Meza';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Meeting with CDC Group regarding Cirrus IR Real Estate IV';
            this.descriptionTextSlide2='CDC Group focused on the environmental sustainability aspects of Cirrus IR Real Estate IV\'s projects and expressed keen interest.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Global Investors",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "CDC Group",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:acount',
                    pillsLabel: "Cirrus IR Real Estate IV",
                }
            ]
            this.dateSlide2='03/08/2023';
            this.iconNameSlide2='Call';

            this.headingTextSlide3='Meeting with Premji Invest regarding Cirrus IR Real Estate IV';
            this.descriptionTextSlide3='Premji Invest inquired about the long-term growth potential and risk management strategies of Cirrus IR Real Estate IV.';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Global Investors",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Premji Invest",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cirrus IR Real Estate IV",
                }
            ]
            this.dateSlide3='03/08/2023';
            this.iconNameSlide3='Call';

            this.headingTextSlide4='Meeting with Partners Group regarding Cirrus IR Real Estate IV';
            this.descriptionTextSlide4='Partners Group was interested in the geographical distribution of investments by Cirrus IR Real Estate IV and potential expansion plans.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Global Investors",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Partners Group",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cirrus IR Real Estate IV",
                }
            ]
            this.dateSlide4='11/08/2022';
            this.iconNameSlide4='Meeting';
        }

        else if(this.recordId=='a0p3t00000VlvRnAAJ') {
            this.headingTextSlide1='Lunch with Matt O\'Leary';
            this.descriptionTextSlide1='Matt O\'Leary for lunch in Beverly Hills\nGreat catch up. He is in town to meet with Mattel\nGave him latest update on our new fund and spoke about our focus on renewables and energy';
            this.pillsSlide1 = []
            this.dateSlide1='01/03/2023';
            this.assignedto='Leonardo Meza';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Discuss Fund IV and Fund III';
            this.descriptionTextSlide2='Had a productive call with Margot at CalSTRS team\n\nMain discussion points:\n• We discussed Cirrus IR Fund III performance\n• We then discussed their possible commitment to Cirrus IR Fund IV\nMargot was happy with the performance of Fund III while had some concerns that there was too much exposure to the renewables sector.\n\nWe then discussed their commitment to Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they\'ve finished reviewing the first set of documents. Margot they they\'re getting close to their allocation limits for private equity and needs to decide how much they can commit.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Cirrus IR Fund III",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Cirrus IR Fund IV",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "California State Teachers' Retirement System",
                }
            ]
            this.dateSlide2='01/10/2022';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Year End Discussion';
            this.descriptionTextSlide3='Met with Michael and Tiffany. The agenda was to discuss the following co-investment opportunities:\n- Senture\n- Aksia\n- Fund IV\n\nThey defintely want to move ahead with Senture but are not sure about the Aksia investment. We ran out of time to discuss Fund IV and this will need to be rescheduled. Interestingly Margot mentioned that they will be looking at ESG investments soon';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Aksia",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Fund IV",
                }
            ]
            this.dateSlide3='11/08/2022';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Tracy: George Catchup';
            this.descriptionTextSlide4='Met with Tracy to discuss our overall performance. Spent the first half of the meeting discussing our portfolio and investment pipeline. She was quite interested in the kind of companies we are targeting, especially in energy and renewables. She said that they are bring on a new investment officer focused on direct investments. I mentioned Polyzen and Cisive as examples of two innovating companies.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tracy Smith",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "George Cole",
                }
            ]
            this.dateSlide4='09/15/2022';
            this.iconNameSlide4='Meeting';
        }
        else if(this.recordId=='a0p3t00000ZztLVAAZ' || this.recordId=='a0p3t00000ZztLaAAJ') {
            this.headingTextSlide1='RAAY Global Investments update';
            this.descriptionTextSlide1='During the meeting held on [01/03/2023], we had the opportunity to engage with the team from RAAY Global Investments, represented by [RAAY Global Investments Team]. Additionally, they introduced us to a prominent consultant firm, SPA Capital, represented by [SPA Capital Representative]. The purpose of the meeting was to discuss potential investment opportunities and explore synergies between our firms.\n\nKey Discussion Points:\nInvestment in Our Fund:\nRAAY Global Investments expressed keen interest in exploring investment opportunities in our fund. They were particularly impressed with our track record, investment strategy, and the potential for long-term growth. They sought further information regarding our fund\'s performance, risk management practices, and the alignment of our investment goals with their client base.\n\nSynergies and Collaboration:\nBoth parties recognized the potential for collaboration and synergies. RAAY Global Investments shared their expertise in certain market segments and highlighted areas where our fund\'s investment focus aligns well with their investment thesis. We discussed the possibility of sharing industry insights, conducting joint due diligence on investment opportunities, and exploring co-investment opportunities in the future.\n\nIntroduction to SPA Capital:\nRAAY Global Investments introduced us to SPA Capital, a renowned consultant firm with deep industry expertise. SPA Capital specializes in providing strategic advice and financial services to institutional investors. They have successfully facilitated numerous investment transactions and offer valuable insights into market trends and investment opportunities.\n\nAction Items:\nFollow-up with RAAY Global Investments: We will promptly follow up with RAAY Global Investments to provide additional information regarding our fund\'s performance, risk management practices, and investor relations materials. This will help them evaluate potential investment opportunities and address any outstanding queries.\n\nExplore Collaboration Opportunities: We will engage with RAAY Global Investments to explore potential areas of collaboration, such as sharing industry insights, conducting joint due diligence, and evaluating co-investment opportunities. This will allow us to leverage each other\'s strengths and enhance the overall investment process.\n\nConnect with SPA Capital: We will initiate contact with SPA Capital and schedule a separate meeting to discuss potential synergies and explore opportunities for collaboration. This will involve exchanging information, understanding their investment preferences, and evaluating ways to benefit from their expertise and network.\n\nConclusion:\nThe meeting with RAAY Global Investments and the introduction to SPA Capital was productive and promising. We are excited about the potential investment opportunities and collaboration prospects that lie ahead. We will proceed with the agreed-upon action items and maintain open lines of communication with both RAAY Global Investments and SPA Capital to explore further synergies and evaluate potential partnerships.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Robert Lozano",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Benaifer Malandkar",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "RAAY Global Investments",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "SPA Capital",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "ESG - Energy",
                }
            ]
            this.dateSlide1='01/03/2023';
            this.assignedto='Leonardo Meza';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Discuss Fund IV and Fund III';
            this.descriptionTextSlide2='Had a productive call with Margot at CalSTRS team\n\nMain discussion points:\n• We discussed Cirrus IR Fund III performance\n• We then discussed their possible commitment to Cirrus IR Fund IV\nMargot was happy with the performance of Fund III while had some concerns that there was too much exposure to the renewables sector.\n\nWe then discussed their commitment to Fund IV, Margot said the team were only given access to the data room this week, it will take another few days before they\'ve finished reviewing the first set of documents. Margot they they\'re getting close to their allocation limits for private equity and needs to decide how much they can commit.';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Cirrus IR Fund III",
                },
                {
                    id: '3',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Cirrus IR Fund IV",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "California State Teachers' Retirement System",
                }
            ]
            this.dateSlide2='01/10/2022';
            this.iconNameSlide2='Meeting';

            this.headingTextSlide3='Year End Discussion';
            this.descriptionTextSlide3='Met with Michael and Tiffany. The agenda was to discuss the following co-investment opportunities:\n- Senture\n- Aksia\n- Fund IV\n\nThey defintely want to move ahead with Senture but are not sure about the Aksia investment. We ran out of time to discuss Fund IV and this will need to be rescheduled. Interestingly Margot mentioned that they will be looking at ESG investments soon';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Senture",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Aksia",
                },
                {
                    id: '4',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Fund IV",
                }
            ]
            this.dateSlide3='11/08/2022';
            this.iconNameSlide3='Meeting';

            this.headingTextSlide4='Tracy: George Catchup';
            this.descriptionTextSlide4='Met with Tracy to discuss our overall performance. Spent the first half of the meeting discussing our portfolio and investment pipeline. She was quite interested in the kind of companies we are targeting, especially in energy and renewables. She said that they are bring on a new investment officer focused on direct investments. I mentioned Polyzen and Cisive as examples of two innovating companies.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tracy Smith",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "George Cole",
                }
            ]
            this.dateSlide4='09/15/2022';
            this.iconNameSlide4='Meeting';
        }
        else if(this.recordId=='a0p3t00000ZKlH7AAL') { 
            this.headingTextSlide1='Saudi Arabia\'s Public Investment update';
            this.descriptionTextSlide1='Lunch with Sadhak and Majet. They indicated that they\'re looking to expand their investment in Consumer good in North America and Europe.\n\nGoing to share additional details of our Private Equity III flagship fund and Europen Buyout III.';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Sadhak Bindal",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Majed AlAssaf",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Michael Callahan",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Saudi Arabia's Public Investment",
                }
            ]
            this.dateSlide1='03/08/2023';
            this.assignedto='Leonardo Meza';
            this.iconNameSlide1='Meeting';

            this.headingTextSlide2='Catchup & Investment discussion';
            this.descriptionTextSlide2='';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Reid Spears",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Praveen Joynathsing",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "George Kaiser Family Foundation",
                }
            ]
            this.dateSlide2='03/08/2023';
            this.iconNameSlide2='Call';

            this.headingTextSlide3='Quarterly Catchup with Calstrs';
            this.descriptionTextSlide3='Meeting with Margot & Tiffany Black\nChristine and I met with Margot and Tiffany at their office in West Sacramento. First time meeting them after a few email exchanges and Zoom calls.\n\nMargot said their allocations to Private Equity Fund will be increased from $1250mn to $2000mn with a 12-month timeframe to commit all the funds.\n\nMargot indicate that their appetite for Co-Investments has increased, they\'re main interest is in manufacturing, retail, real estate and transportation.\n\nAdditional funds might become available as they\'re looking to exit a few underperforming fund managers within the next 2 years, or earlier if they offload their fund investments earlier to another LP.\nThey want to hear about our next flagship fund as they\'ve heard good things from other family office, they wouldn’t share who.';
            this.pillsSlide3 = [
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
                    pillsLabel: "California State Teachers' Retirement System",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Cambridge Associates",
                },
                {
                    id: '5',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Cirrus IR Fund IV",
                }
            ]
            this.dateSlide3='03/08/2023';
            this.iconNameSlide3='Call';

            this.headingTextSlide4='Handrymon / Cirrus IR introduction call';
            this.descriptionTextSlide4='Had a good introductory call with Jerome Flagstaff from Hardymon Family, who is the main point of contact.\n\nThe products of interest to him are Europe, GP secondaries, Infra, Life Sciences, and Liquid Loans. However, there is interest for Cirrus IR Fund IV.\n\nJermone indicated that they\'re starting to look for additional returns by doing Co-Investments in Tech companies.\n\nThere is also no interest for Real Estate, for the same reason.\n They use Cambridge as an advisor and have a joint investment program in PE together with the Compagnia di San Paolo (managed by Fondaco, Davide Tinelli).\nTo follow up, meeting in Milan at the end of June.';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Jerome Flagstaff",
                },
                {
                    id: '2',
                    pillsIcon: 'custom:custom20',
                    pillsLabel: "Cirrus IR Fund III",
                },
                {
                    id: '3',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Fondaco",
                },
                {
                    id: '4',
                    pillsIcon: 'standard:account',
                    pillsLabel: "Davide Tinelli",
                }
            ]
            this.dateSlide4='11/08/2022';
            this.iconNameSlide4='Meeting';
        }

        else if(this.recordId=='a0p3t00000Zzb6WAAR') { 
            this.headingTextSlide1='Warm Holiday Greetings and Best Wishes for the New Year!';
            this.descriptionTextSlide1='Dear Margot,\n\nAs the year ends, we wanted to take a moment to express our sincerest gratitude for your continued trust and support throughout this year. It has been a pleasure working with you and having you as our valued partner in the world of investments.\n\nThe holiday season is a time for reflection, celebration, and connection with our loved ones. It also offers an opportunity to extend our warmest wishes to you and your team. We hope this festive season brings joy, peace, and rejuvenation to your lives, allowing you to cherish special moments with family and friends.\n\nLooking back at the past year, we are grateful for the collaborative efforts, insights, and expertise you have shared with us. Your partnership has been instrumental in our success, and we genuinely appreciate the trust you have placed in our firm. We remain committed to delivering exceptional results and creating long-term value for our investors.\n\nAs we eagerly anticipate the new year, we recognize the challenges and opportunities that lie ahead. Together, we will navigate the ever-evolving investment landscape and strive for continued growth and prosperity. We are excited about the possibilities that await us and the potential to achieve even greater milestones together.\n\nOnce again, we extend our heartfelt thanks for your unwavering support and wish you a joyous holiday season filled with laughter, love, and cherished memories. May the coming year be one of renewed hope, abundance, and remarkable achievements for you and your organization.\n\nWarmest regards,\n\nPeter Griffin\nManaging Parnter\nCirrus IR';
            this.pillsSlide1 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Margot Wirth",
                },
                {
                    id: '2',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Peter Griffin",
                }
            ]
            this.dateSlide1='03/08/2023';
            this.assignedto='Leonardo Meza';
            this.iconNameSlide1='Email';

            this.headingTextSlide2='Warm Holiday Greetings and Best Wishes for the New Year!';
            this.descriptionTextSlide2='Dear Tiffany,\n\nAs the year ends, we wanted to take a moment to express our sincerest gratitude for your continued trust and support throughout this year. It has been a pleasure working with you and having you as our valued partner in the world of investments.\n\nThe holiday season is a time for reflection, celebration, and connection with our loved ones. It also offers an opportunity to extend our warmest wishes to you and your team. We hope this festive season brings joy, peace, and rejuvenation to your lives, allowing you to cherish special moments with family and friends.\n\nooking back at the past year, we are grateful for the collaborative efforts, insights, and expertise you have shared with us. Your partnership has been instrumental in our success, and we genuinely appreciate the trust you have placed in our firm. We remain committed to delivering exceptional results and creating long-term value for our investors.\n\nAs we eagerly anticipate the new year, we recognize the challenges and opportunities that lie ahead. Together, we will navigate the ever-evolving investment landscape and strive for continued growth and prosperity. We are excited about the possibilities that await us and the potential to achieve even greater milestones together.\n\nOnce again, we extend our heartfelt thanks for your unwavering support and wish you a joyous holiday season filled with laughter, love, and cherished memories. May the coming year be one of renewed hope, abundance, and remarkable achievements for you and your organization.\n\nWarmest regards,\n\nPeter Griffin\nManaging Parnter\nCirrus IR';
            this.pillsSlide2 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Tiffany Black",
                }
            ]
            this.dateSlide2='01/10/2022';
            this.iconNameSlide2='Email';

            this.headingTextSlide3='Warm Holiday Greetings and Best Wishes for the New Year!';
            this.descriptionTextSlide3='Dear Patricia,\n\nAs the year ends, we wanted to take a moment to express our sincerest gratitude for your continued trust and support throughout this year. It has been a pleasure working with you and having you as our valued partner in the world of investments.\n\nThe holiday season is a time for reflection, celebration, and connection with our loved ones. It also offers an opportunity to extend our warmest wishes to you and your team. We hope this festive season brings joy, peace, and rejuvenation to your lives, allowing you to cherish special moments with family and friends.\n\nLooking back at the past year, we are grateful for the collaborative efforts, insights, and expertise you have shared with us. Your partnership has been instrumental in our success, and we genuinely appreciate the trust you have placed in our firm. We remain committed to delivering exceptional results and creating long-term value for our investors.\n\nAs we eagerly anticipate the new year, we recognize the challenges and opportunities that lie ahead. Together, we will navigate the ever-evolving investment landscape and strive for continued growth and prosperity. We are excited about the possibilities that await us and the potential to achieve even greater milestones together.\n\nOnce again, we extend our heartfelt thanks for your unwavering support and wish you a joyous holiday season filled with laughter, love, and cherished memories. May the coming year be one of renewed hope, abundance, and remarkable achievements for you and your organization.\n\nWarmest regards,\n\nPeter Griffin\nManaging Parnter\nCirrus IR';
            this.pillsSlide3 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Patricia Wild",
                }
            ]
            this.dateSlide3='12/01/2022';
            this.iconNameSlide3='Email';

            this.headingTextSlide4='Warm Holiday Greetings and Best Wishes for the New Year!';
            this.descriptionTextSlide4='Dear Heather,\n\nAs the year ends, we wanted to take a moment to express our sincerest gratitude for your continued trust and support throughout this year. It has been a pleasure working with you and having you as our valued partner in the world of investments.\n\nThe holiday season is a time for reflection, celebration, and connection with our loved ones. It also offers an opportunity to extend our warmest wishes to you and your team. We hope this festive season brings joy, peace, and rejuvenation to your lives, allowing you to cherish special moments with family and friends.\n\nLooking back at the past year, we are grateful for the collaborative efforts, insights, and expertise you have shared with us. Your partnership has been instrumental in our success, and we genuinely appreciate the trust you have placed in our firm. We remain committed to delivering exceptional results and creating long-term value for our investors.\n\nAs we eagerly anticipate the new year, we recognize the challenges and opportunities that lie ahead. Together, we will navigate the ever-evolving investment landscape and strive for continued growth and prosperity. We are excited about the possibilities that await us and the potential to achieve even greater milestones together.\n\nOnce again, we extend our heartfelt thanks for your unwavering support and wish you a joyous holiday season filled with laughter, love, and cherished memories. May the coming year be one of renewed hope, abundance, and remarkable achievements for you and your organization.\n\nWarmest regards,\n\nPeter Griffin\nManaging Parnter\nCirrus IR';
            this.pillsSlide4 = [
                {
                    id: '1',
                    pillsIcon: 'standard:contact',
                    pillsLabel: "Heather Huff",
                }
            ]
            this.dateSlide4='09/08/2022';
            this.iconNameSlide4='Email';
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
        this.prevdisableButton = true;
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
     i = 1;
     @track getdisabled = false;
     @track prevdisableButton = false;
     @track currentindex = 0;
     
     nextslide(event){  
         let items= this.template.querySelectorAll('.slds-carousel__panel');
         this.i = (this.i+1);
         console.log("this.i",  this.i);
         console.log("items.length", items.length);
         //alert(items.length);
         if (items.length -2 < this.i) {
            //  this.i = 0
             this.getdisabled = true;
            
         }
         console.log(">>> A N ", this.i);
         if(items.length-1  >= this.i ){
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