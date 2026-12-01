// JPMC demo content for Firm "Citadel" (Account 0018c00002rOVLBAA4), per Firm_Page_Citadel_v1q / JPMC_Page_Citadel_v1i.
// Data only. Imported by the Cirrus LP (*CLP) components inside their Citadel branches.

export const CITADEL_ID = '0018c00002rOVLBAA4';

const ORG = 'https://cirruscapital.lightning.force.com/lightning/r/';
const accountUrl = (id) => ORG + 'Account/' + id + '/view';
const PLACEHOLDER = 'www.google.com';

// Pill / tag types used in the content pack -> SLDS icon names
const PILL_ICON = {
    contact: 'standard:contact',
    account: 'standard:account',
    user: 'standard:user',
    c20: 'custom:custom20',
    c47: 'custom:custom47'
};
// Interaction type -> utility icon used by the cards and the View All table
const TYPE_ICON = {
    Call: 'utility:call',
    Email: 'utility:email',
    Meeting: 'utility:date_input',
    Task: 'utility:task'
};
// Interaction type -> standard icon in the viewer headers (as the v1q pages: Meeting and Task use date_input)
const VIEWER_ICON = {
    Call: 'standard:call',
    Email: 'standard:email',
    Meeting: 'standard:date_input',
    Task: 'standard:date_input'
};

/* ---------- Interactions (newest first) ---------- */
export const INTERACTIONS = [
    {type: 'Call', date: '10/29/2026', subject: 'Reference Call – Thomas Hale (Millennium) re: Citadel', notes: 'REFERENCE CHECK\nManager / Fund: Citadel / Citadel Tactical Trading Fund\nReferee: Thomas Hale\nReferee firm and role: Millennium Management, Portfolio Manager (Global Macro)\nRelationship to manager: Former PM on the Citadel Tactical Trading team; reported to Michael Sanderson\nPeriod of overlap: 2015-2022\nReference type: Manager-provided\nReference provided by: Sophia Bennett, Head of Investor Relations, Citadel\n\n1. Investment process and discipline\n- Repeatable process: macro views expressed through rates, FX and commodity options\n- Every new idea goes through the weekly risk committee before sizing; no exceptions for senior PMs\n2. Risk management\n- Drawdown limits per book (5% soft, 7.5% hard); central risk can cut positions without PM sign-off\n- Saw it enforced in March 2020 - books cut within a day, fund recovered by Q3\n3. Team and key person\n- Michael Sanderson runs the book day to day; deputy CIO cover since 2024 is credible\n- Junior PM turnover is high, senior team stable\n4. Culture and governance\n- Demanding and performance-driven; compliance strong and independent of the investment team\n5. Capacity and scalability\n- Main concern: fund has soft-closed twice; strategy works best below current size\n- Recommends securing capacity in writing before allocating\n6. Would you invest with or work with them again?\n- Yes - would allocate; rates the risk culture above most multi-strategy peers\n\nRed flags:\n- None on integrity or operations. Watch capacity and pass-through expenses\nOther managers mentioned:\n- ExodusPoint Capital Management - two former Tactical Trading PMs moved there in 2023\nOverall view: Positive\n\nFollow-ups:\n- Confirm capacity reservation wording in the side letter - Robert Lozano\n- Share reference summary with IC members before the final vote - Lauren Murphy', people: 'Thomas Hale, Robert Lozano', user: 'Robert Lozano', tags: [['Thomas Hale', 'contact'], ['Robert Lozano', 'user'], ['Citadel', 'account'], ['Project Screens', 'c47'], ['Citadel Tactical Trading Fund', 'account'], ['Reference Call', 'c20'], ['Sophia Bennett', 'contact'], ['Michael Sanderson', 'contact'], ['Millennium Management', 'account'], ['ExodusPoint Capital Management', 'account']]},
    {type: 'Call', date: '10/28/2026', subject: 'CalPERS – Interest in Citadel Tactical Trading Fund', notes: 'Caller: Jacob Henderson, Senior Portfolio Manager, CalPERS.\n\nDiscussion\n- CalPERS looking to add global macro exposure in 2027\n- Heard from its consultant, Cambridge Associates, that Citadel Tactical Trading Fund is under review on the JPM platform\n- Asked about access, minimums and timing\n\nOur position\n- IC met on 27 Oct; formal vote in progress\n- Capacity is limited — any allocation depends on the capacity reservation in the side letter\n\nNext steps\n- Confirm IC outcome and platform availability to Jacob — Robert Lozano\n- Share fund summary once approved — Lauren Murphy', people: 'Jacob Henderson, Robert Lozano, Lauren Murphy', user: 'Robert Lozano', tags: [['Jacob Henderson', 'contact'], ['Robert Lozano', 'user'], ['Lauren Murphy', 'user'], ['Citadel', 'account'], ['Citadel Tactical Trading Fund', 'account'], ['CalPERS', 'account'], ['Cambridge Associates', 'account'], ['Capacity', 'c20']]},
    {type: 'Email', date: '10/28/2026', subject: 'Cambridge Associates – Research View on Citadel Tactical Trading Fund', notes: 'From: Hannah Pierce\nTo: Lauren Murphy\nSubject: Citadel Tactical Trading Fund – our research view\n\nHi Lauren,\n\nAs discussed, a summary of our current view on Citadel Tactical Trading Fund:\n\n- Research rating: Buy, held since 2023\n- Strengths: risk framework, team depth, consistent macro returns\n- Watch points: capacity and pass-through costs\n- Several of our clients, including CalPERS, are asking about access\n\nHappy to compare notes once your IC has voted.\n\nBest regards,\nHannah', people: 'Hannah Pierce, Lauren Murphy', user: 'Lauren Murphy', tags: [['Hannah Pierce', 'contact'], ['Lauren Murphy', 'user'], ['Citadel', 'account'], ['Project Screens', 'c47'], ['Citadel Tactical Trading Fund', 'account'], ['Cambridge Associates', 'account'], ['Consultant Research', 'c20']]},
    {type: 'Meeting', date: '10/27/2026', subject: 'IC Meeting – Project Screens', notes: 'Proposal: USD 150m allocation to Citadel Tactical Trading Fund.\n\nDiscussion\n- Capacity risk — committee wants capacity reserved in writing\n- Fee pass-through versus peers — ExodusPoint benchmark noted\n- Key-person cover — satisfied with deputy CIO arrangement\n- ODD and risk findings accepted\n\nOutcome: Proceed to formal vote in Navatar.\n\nCondition: Side letter to confirm capacity reservation.\n\nNext steps\n- Submit for IC approval — Lauren Murphy', people: 'Christine Wilkinson, Alice Jonas, Daniel Mathers, Robert Lozano, Lauren Murphy', user: 'Lauren Murphy', tags: [['Christine Wilkinson', 'user'], ['Alice Jonas', 'user'], ['Daniel Mathers', 'user'], ['Robert Lozano', 'user'], ['Lauren Murphy', 'user'], ['Citadel', 'account'], ['Project Screens', 'c47'], ['Citadel Tactical Trading Fund', 'account'], ['IC Meeting', 'c20'], ['ExodusPoint Capital Management', 'account']]},
    {type: 'Task', date: '10/14/2026', subject: 'Pre-IC Review – Consolidated Findings', notes: 'Summary: Recommend proceeding to IC with a USD 150m allocation.\n\n- Investment (Lauren Murphy) — Complete: Sharpe above peer median; compared with Two Sigma and D. E. Shaw macro books\n- Operational DD (Robert Jones) — Complete: No material findings\n- Risk — Complete: Drawdown controls robust\n- Legal — Open: Side letter capacity clause\n- Compliance — Open: KYC refresh\n\nKey risks\n- Capacity — fund has soft-closed twice\n- Fee pass-through above modelled levels\n\nNext steps\n- Close Legal and Compliance items before IC — Robert Lozano', people: 'Lauren Murphy, Robert Lozano', user: 'Lauren Murphy', tags: [['Lauren Murphy', 'user'], ['Robert Lozano', 'user'], ['Citadel', 'account'], ['Project Screens', 'c47'], ['Citadel Tactical Trading Fund', 'account'], ['Pre-IC', 'c20'], ['Two Sigma', 'account'], ['D. E. Shaw & Co.', 'account']]},
    {type: 'Meeting', date: '09/30/2026', subject: 'Operational Due Diligence Onsite – Miami', notes: 'Location: Citadel, Miami office\n\nAreas reviewed\n- Trade lifecycle and reconciliation\n- Cash controls — dual authorisation, call-back verification\n- Cybersecurity and business continuity\n- Valuation policy — independent of the investment team\n\nFindings\n- No material findings\n- Minor: latest BCP test results not yet shared\n\nNext steps\n- Obtain BCP test results from David Chen — Robert Jones', people: 'Anna Müller, David Chen, Robert Jones', user: 'Robert Jones', tags: [['Anna Müller', 'contact'], ['David Chen', 'contact'], ['Robert Jones', 'user'], ['Citadel', 'account'], ['Project Screens', 'c47'], ['Citadel Tactical Trading Fund', 'account'], ['Operational Due Diligence', 'c20'], ['Onsite Visit', 'c20']]},
    {type: 'Meeting', date: '09/09/2026', subject: 'Initial DD – Portfolio Construction and Risk', notes: 'Agenda\n1. Portfolio construction\n2. Risk management\n3. Terms\n\n1. Portfolio construction\n- Macro-driven: rates, FX and commodities, expressed through derivatives and options\n- Tactical positioning with typical holding periods of weeks to months\n\n2. Risk management\n- Drawdown limits per book, central risk oversight (consistent with R1)\n- Key-person cover: deputy CIO in place since 2024\n\n3. Terms\n\n- Liquidity: Quarterly\n- Notice period: 60 days\n- Lock-up: 1-year soft\n- Management fee: 1.5%\n- Performance fee: 20%\n\nNext steps\n- Schedule ODD onsite — Robert Jones\n- Performance attribution analysis — Lauren Murphy', people: 'Michael Sanderson, Sophia Bennett, Lauren Murphy, Robert Lozano', user: 'Lauren Murphy', tags: [['Michael Sanderson', 'contact'], ['Sophia Bennett', 'contact'], ['Lauren Murphy', 'user'], ['Robert Lozano', 'user'], ['Citadel', 'account'], ['Project Screens', 'c47'], ['Citadel Tactical Trading Fund', 'account'], ['Initial Due Diligence', 'c20'], ['DDQ', 'c20']]},
    {type: 'Email', date: '09/02/2026', subject: 'DDQ and Materials – Citadel Tactical Trading Fund', notes: 'From: Sophia Bennett\nTo: Lauren Murphy\nSubject: Citadel Tactical Trading Fund – DDQ and supporting materials\n\nHi Lauren,\n\nPlease find attached the materials requested following our meeting in July:\n\n- AIMA DDQ (2026)\n- Monthly track record since inception\n- Offering memorandum and draft side letter\n- Latest audited financial statements\n\nHappy to set up the portfolio construction session with Michael. Would 9 September work?\n\nBest regards,\nSophia', people: 'Sophia Bennett, Lauren Murphy', user: 'Lauren Murphy', tags: [['Sophia Bennett', 'contact'], ['Lauren Murphy', 'user'], ['Citadel', 'account'], ['Project Screens', 'c47'], ['Citadel Tactical Trading Fund', 'account'], ['DDQ', 'c20']]},
    {type: 'Call', date: '08/28/2026', subject: 'Reference Call – Marshall Wace', notes: 'Reference: Oliver Brandt, Partner at Marshall Wace. Worked with the Tactical Trading CIO at Citadel. Sourced through our own network.\n\nKey points\n- CIO is disciplined on sizing and cuts losing positions early\n- Team stable; deputy CIO well regarded\n- Demanding culture, but senior turnover low\n\nOutcome: Positive. No concerns.', people: 'Oliver Brandt, Lauren Murphy', user: 'Lauren Murphy', tags: [['Oliver Brandt', 'contact'], ['Lauren Murphy', 'user'], ['Citadel', 'account'], ['Project Screens', 'c47'], ['Citadel Tactical Trading Fund', 'account'], ['Reference Call', 'c20'], ['Marshall Wace', 'account']]},
    {type: 'Call', date: '08/26/2026', subject: 'Reference Call – Fund Administrator', notes: 'Reference: Karen Doyle, Relationship Manager, Northgate Fund Services.\n\nKey points\n- Independent daily NAV; monthly reconciliation with two prime brokers\n- No NAV restatements in the last five years\n- SOC 1 Type II report current — copy requested\n\nOutcome: No concerns. Feeds into ODD.', people: 'Karen Doyle, Lauren Murphy', user: 'Lauren Murphy', tags: [['Karen Doyle', 'contact'], ['Lauren Murphy', 'user'], ['Citadel', 'account'], ['Project Screens', 'c47'], ['Citadel Tactical Trading Fund', 'account'], ['Reference Call', 'c20'], ['Operational Due Diligence', 'c20']]},
    {type: 'Call', date: '08/19/2026', subject: 'Reference Call – Two Sigma', notes: 'Reference: Priya Raman, Portfolio Manager at Two Sigma. Former Citadel macro PM. Provided by Citadel IR.\n\nPositives\n- Consistent risk discipline through 2022 volatility\n- Responsive IR — questions answered within 48 hours\n- Transparent position-level reporting\n\nConcerns\n- Capacity: fund soft-closed twice in three years — secure capacity early\n- Fee pass-through can add 3–5% in a strong year\n\nPeer comparison\n- Suggested ExodusPoint Capital Management as a benchmark for pass-through costs\n\nNext steps\n- Raise capacity reservation in term discussions — Robert Lozano', people: 'Priya Raman, Lauren Murphy', user: 'Lauren Murphy', tags: [['Priya Raman', 'contact'], ['Lauren Murphy', 'user'], ['Citadel', 'account'], ['Project Screens', 'c47'], ['Citadel Tactical Trading Fund', 'account'], ['Reference Call', 'c20'], ['Two Sigma', 'account'], ['ExodusPoint Capital Management', 'account'], ['Capacity', 'c20']]},
    {type: 'Call', date: '08/12/2026', subject: 'Reference Call – ExodusPoint', notes: 'Reference: Mark Ellison, Head of Risk at ExodusPoint Capital Management. Citadel risk PM 2017–2024. Sourced through our own network.\n\nRisk framework\n- Hard drawdown limits per book — 5% triggers a capital cut, 7.5% a stop-out\n- Daily risk review with the central risk team; factor exposures hedged centrally\n- Risk team can cut positions without PM sign-off — confirmed this happened in practice\n\nCulture\n- High turnover at junior PM level is by design; senior leadership stable\n\nWatch points\n- Ask about key-person cover for the Tactical Trading CIO\n\nNext steps\n- Add key-person question to Initial DD agenda — Lauren Murphy', people: 'Mark Ellison, Lauren Murphy, Robert Lozano', user: 'Lauren Murphy', tags: [['Mark Ellison', 'contact'], ['Lauren Murphy', 'user'], ['Robert Lozano', 'user'], ['Citadel', 'account'], ['Project Screens', 'c47'], ['Citadel Tactical Trading Fund', 'account'], ['Reference Call', 'c20'], ['ExodusPoint Capital Management', 'account'], ['Risk Management', 'c20']]},
    {type: 'Meeting', date: '07/22/2026', subject: 'Introduction – Citadel Tactical Trading Fund', notes: 'Purpose: Screening meeting — Tactical Trading Fund as a candidate for the recommended hedge fund list.\n\nDiscussion\n- Strategy: global macro, derivatives and options for tactical positioning\n- AUM USD 25bn; North America and Europe focus\n- Track record: positive returns in 8 of the last 10 years\n\nFit\n- Fills the global macro gap from the 2026 platform review — current macro exposure is Bridgewater Associates only\n- Complements Citadel Global Equities Fund already on the platform\n\nNext steps\n- Request DDQ and track record — Lauren Murphy\n- Schedule portfolio team meeting — Sophia Bennett', people: 'Sophia Bennett, Jonathan Carter, Lauren Murphy', user: 'Lauren Murphy', tags: [['Sophia Bennett', 'contact'], ['Jonathan Carter', 'contact'], ['Lauren Murphy', 'user'], ['Citadel', 'account'], ['Project Screens', 'c47'], ['Citadel Tactical Trading Fund', 'account'], ['Screening', 'c20'], ['Manager Introduction', 'c20'], ['Bridgewater Associates', 'account']]},
    {type: 'Call', date: '07/15/2026', subject: 'Q2 2026 Quarterly Monitoring – Global Equities Fund', notes: 'Performance\n- In line with expectations; volatility below target\n- Ahead of Viking Global Investors, the platform\'s other long/short equity manager, for the quarter\n\nTeam changes\n- Two senior PM departures in the equities book — replaced internally\n\nOutcome: No change to risk rating.\n\nNext steps\n- Next touchpoint — October 2026 — Lauren Murphy', people: 'Sophia Bennett, Lauren Murphy', user: 'Lauren Murphy', tags: [['Sophia Bennett', 'contact'], ['Lauren Murphy', 'user'], ['Citadel', 'account'], ['Citadel Global Equities Fund', 'account'], ['Quarterly Monitoring', 'c20'], ['Viking Global Investors', 'account']]},
    {type: 'Meeting', date: '03/11/2026', subject: 'Annual Review 2025 – Global Equities Fund', notes: 'Purpose: Annual review against the original IC thesis.\n\nIC thesis check\n- Diversified long/short equity book — intact\n- Strong risk discipline — intact\n\nFinancial statements\n- 2025 audited statements reviewed with Elena Brooks — unqualified opinion, no issues\n\nFlags\n- Fee pass-through higher than modelled at IC; Marshall Wace charges less for a comparable book — raise at next fee discussion\n\nOutcome: Risk rating held at Medium. Next annual review March 2027.', people: 'Sophia Bennett, Elena Brooks, Jonathan Carter, Lauren Murphy, Robert Lozano', user: 'Lauren Murphy', tags: [['Sophia Bennett', 'contact'], ['Elena Brooks', 'contact'], ['Jonathan Carter', 'contact'], ['Lauren Murphy', 'user'], ['Robert Lozano', 'user'], ['Citadel', 'account'], ['Citadel Global Equities Fund', 'account'], ['Annual Review', 'c20'], ['Financial Statements', 'c20'], ['Marshall Wace', 'account']]},
    {type: 'Email', date: '02/20/2026', subject: 'Audited Financial Statements 2025', notes: 'From: Elena Brooks\nTo: Lauren Murphy\nSubject: Citadel Global Equities Fund – 2025 audited financial statements\n\nHi Lauren,\n\nAttached are the 2025 audited financial statements for Citadel Global Equities Fund, with an unqualified audit opinion.\n\nHappy to walk through them at the annual review on 11 March.\n\nBest regards,\nElena', people: 'Elena Brooks, Lauren Murphy', user: 'Lauren Murphy', tags: [['Elena Brooks', 'contact'], ['Lauren Murphy', 'user'], ['Citadel', 'account'], ['Citadel Global Equities Fund', 'account'], ['Financial Statements', 'c20']]},
    {type: 'Meeting', date: '06/18/2025', subject: 'Q2 2025 Quarterly Monitoring – Global Equities Fund', notes: 'First quarterly review after onboarding.\n\nPerformance and positioning\n- Exposure and positioning in line with DD\n- Reporting feeds working as expected\n\nOther\n- Citadel interested in presenting Citadel Tactical Trading Fund to the platform in 2026\n\nRisk rating: Medium — no change', people: 'Sophia Bennett, Lauren Murphy', user: 'Lauren Murphy', tags: [['Sophia Bennett', 'contact'], ['Lauren Murphy', 'user'], ['Citadel', 'account'], ['Citadel Global Equities Fund', 'account'], ['Quarterly Monitoring', 'c20'], ['Citadel Tactical Trading Fund', 'account']]},
    {type: 'Task', date: '03/14/2025', subject: 'Onboarding Complete – Citadel Global Equities Fund', notes: 'Status: Onboarding complete.\n\nChecklist\n- Subscription executed\n- KYC / AML complete\n- Administrator reporting feeds live\n- Platform approval — available to wealth clients from 1 April 2025\n\nMonitoring set up\n- Review frequency: Quarterly, with annual review\n- Monitoring analyst: Lauren Murphy', people: 'Robert Jones, Lauren Murphy', user: 'Robert Jones', tags: [['Robert Jones', 'user'], ['Lauren Murphy', 'user'], ['Citadel', 'account'], ['Citadel Global Equities Fund', 'account'], ['Onboarding', 'c20'], ['Platform Approval', 'c20']]},
    {type: 'Email', date: '02/26/2025', subject: 'Operational Setup Confirmed', notes: 'From: Sophia Bennett\nTo: Robert Jones\nCc: Richard Hamilton\nSubject: Citadel Global Equities Fund – operational setup confirmed\n\nHi Robert,\n\nConfirming the following is now in place:\n\n- Monthly NAV and position-level reporting via the administrator, starting February\n- Wire instructions verified by call-back with Richard in Treasury\n- Investor portal access issued to your monitoring team\n\nLet me know if anything else is needed ahead of 10 March.\n\nBest regards,\nSophia', people: 'Sophia Bennett, Robert Jones', user: 'Robert Jones', tags: [['Sophia Bennett', 'contact'], ['Robert Jones', 'user'], ['Citadel', 'account'], ['Citadel Global Equities Fund', 'account'], ['Onboarding', 'c20'], ['Operational Setup', 'c20']]},
    {type: 'Call', date: '02/05/2025', subject: 'Onboarding Kick-off – Citadel Global Equities Fund', notes: 'Purpose: Kick-off following IC approval.\n\nTimeline agreed\n\n- Subscription documents: 20 Feb\n- KYC / AML: 28 Feb\n- Operational setup: 10 Mar\n\nPoints of contact\n- Citadel: Sophia Bennett\n- JPM: Robert Jones\n\nNotes\n- Side letter terms confirmed as approved by IC', people: 'Sophia Bennett, Robert Jones, Lauren Murphy', user: 'Robert Jones', tags: [['Sophia Bennett', 'contact'], ['Robert Jones', 'user'], ['Lauren Murphy', 'user'], ['Citadel', 'account'], ['Citadel Global Equities Fund', 'account'], ['Onboarding', 'c20']]}
];

const tagNames = (it) => it.tags.map(([name]) => name);
// Tags column text: tags without the people already shown under Participants
const tagText = (it) => { const ppl = it.people.split(',').map((p) => p.trim()); return tagNames(it).filter((n) => !ppl.includes(n)).join(', '); };
const pills = (it) => it.tags.map(([name, type], i) => ({id: String(i + 1), pillsIcon: PILL_ICON[type] || PILL_ICON.account, pillsLabel: name}));

/* interactionCardCLP: latest 4 interactions (cards use single line breaks) */
export function cardInteractions() {
    return INTERACTIONS.slice(0, 4).map((it, i) => ({
        id: 'citadel-card-' + i,
        badge: it.date,
        icon: TYPE_ICON[it.type],
        iconName: it.type,
        buttonLabel: 'Edit Note',
        utility: 'utility:edit',
        title: it.subject,
        description: it.notes.replace(/\n\n+/g, '\n')
    }));
}

/* viewMeetingCallEmailPopCarousalCLP: the same 4 interactions as slides */
export function carouselSlides() {
    return INTERACTIONS.slice(0, 4).map((it) => ({
        heading: it.subject,
        description: it.notes,
        pills: pills(it),
        date: it.date,
        user: it.user,
        type: it.type,
        typeIcon: VIEWER_ICON[it.type]
    }));
}

/* viewAllPopupScreenCLP rows; optional filter = firm / person / product name from Tagged */
export function viewAllRows(filter) {
    const has = (it) => !filter || tagNames(it).includes(filter) || it.people.split(',').map((p) => p.trim()).includes(filter);
    return INTERACTIONS.filter(has).map((it) => ({
        dynamicIcon: TYPE_ICON[it.type],
        date: it.date,
        nameName: it.subject,
        Details: it.notes,
        subject: PLACEHOLDER,
        Participants: it.people,
        Tags: tagText(it),
        peopleuser: 'click here to view all people'
    }));
}


/* viewAll ("Emails With <contact>"): Exchange email metadata; saved = subject of the Navatar interaction it opens */
const CONTACT_EMAILS = {
    'Sophia Bennett': [
        ['Inbound Email', '10/26/2026', 'Capacity reservation – side letter wording', 'Robert Lozano', 'Lauren Murphy', ''],
        ['Outbound Email', '10/20/2026', 'Citadel Tactical Trading Fund – IC timing', 'Sophia Bennett', 'Robert Lozano', ''],
        ['Inbound Email', '10/02/2026', 'ODD onsite – follow-up documents', 'Robert Jones', 'Lauren Murphy', ''],
        ['Outbound Email', '09/16/2026', 'RE: DDQ and Materials – Citadel Tactical Trading Fund', 'Sophia Bennett', '', ''],
        ['Inbound Email', '09/02/2026', 'DDQ and Materials – Citadel Tactical Trading Fund', 'Lauren Murphy', '', 'DDQ and Materials – Citadel Tactical Trading Fund'],
        ['Outbound Email', '07/24/2026', 'Thank you – introduction meeting', 'Sophia Bennett', 'Robert Lozano', ''],
        ['Inbound Email', '07/10/2026', 'Q2 2026 investor letter – Citadel Global Equities Fund', 'Lauren Murphy', '', ''],
        ['Inbound Email', '02/26/2025', 'Operational Setup Confirmed', 'Robert Jones', 'Lauren Murphy', 'Operational Setup Confirmed'],
        ['Outbound Email', '02/06/2025', 'Onboarding checklist – Citadel Global Equities Fund', 'Sophia Bennett', 'Lauren Murphy', '']
    ]
};
export function contactEmailRows(name) {
    const list = CONTACT_EMAILS[name];
    return list && list.map(([category, date, subjectName, to, cc, saved], i) => ({
        id: 'citadel-em-' + i, category, date, subjectName, subject: PLACEHOLDER, saved,
        to, To: to ? PLACEHOLDER : '', ccc: cc, CC: cc ? PLACEHOLDER : ''
    }));
}

/* viewMeetingPopUp ("Meetings with <contact>"): meetings, calls and tasks the contact took part in (no emails) */
export function contactMeetingRows(name) {
    return INTERACTIONS
        .filter((it) => it.type !== 'Email' && it.people.split(',').map((p) => p.trim()).includes(name))
        .map((it, i) => ({
            id: 'citadel-mt-' + i,
            dynamicIcon: TYPE_ICON[it.type],
            date: it.date,
            nameName: it.subject,
            Details: it.notes,
            subject: PLACEHOLDER,
            participants: it.people,
            tags: tagText(it),
            peopleuser: 'click here to view all people'
        }));
}

/* contactDeallistPopup ("Deals With <contact>") */
const CONTACT_DEALS = {
    'Sophia Bennett': [
        {id: 'citadel-dl-0', dealName: 'Project Screens', dealUrl: ORG + 'navpeII__Pipeline__c/a0F8c00000jfUxmEAE/view',
            compName: 'Citadel Tactical Trading Fund', compUrl: PLACEHOLDER, date: '07/22/2026', status: 'Full DD',
            Sourcefirm: accountUrl(CITADEL_ID), SourcefirmName: 'Citadel', Sourcecontact: PLACEHOLDER, SourcecontactName: 'Sophia Bennett'}
    ]
};
export function contactDealRows(name) {
    return CONTACT_DEALS[name];
}

/* allInteractionViewPopCLP: one interaction (looked up by subject) with up to 8 tags */
export function viewerSlide(subject) {
    const it = INTERACTIONS.find((x) => x.subject === subject) || INTERACTIONS[0];
    return {
        type: it.type,
        typeIcon: VIEWER_ICON[it.type],
        heading: it.subject,
        notes: it.notes,
        user: it.user,
        date: it.date,
        tags: it.tags.slice(0, 8).map(([name, type]) => ({label: name, icon: PILL_ICON[type] || PILL_ICON.account}))
    };
}

/* ---------- Tagged ---------- */
const FIRM_IDS = {
    'ExodusPoint Capital Management': '001iw000007qQQkAAM',
    'Cambridge Associates': '0018c00002rOTLNAA4',
    'Two Sigma': '0018c00002rOVLAAA4',
    'CalPERS': '0018c0000341ax8AAA',
    'D. E. Shaw & Co.': '0018c00002rOVLPAA4',
    'Bridgewater Associates': '0018c00002rOVKUAA4',
    'Viking Global Investors': '0018c00002rOVLVAA4',
    'Millennium Management': '0018c00002rOVL9AAO'
};
const tagRow = ([name, count], url) => ({entityType: name, entityTypeUrl: url || PLACEHOLDER, tier: String(count), tierUrl: PLACEHOLDER});

export const TAGGED_FIRMS = [
    ['ExodusPoint Capital Management', 4], ['Cambridge Associates', 2], ['Two Sigma', 2], ['Marshall Wace', 2],
    ['CalPERS', 1], ['D. E. Shaw & Co.', 1], ['Bridgewater Associates', 1], ['Viking Global Investors', 1], ['Millennium Management', 1]
].map((r) => tagRow(r, FIRM_IDS[r[0]] ? accountUrl(FIRM_IDS[r[0]]) : null));

export const TAGGED_PEOPLE = [
    ['Sophia Bennett', 9], ['Jonathan Carter', 2], ['Elena Brooks', 2], ['Michael Sanderson', 2], ['Anna Müller', 1], ['David Chen', 1],
    ['Mark Ellison', 1], ['Priya Raman', 1], ['Oliver Brandt', 1], ['Karen Doyle', 1], ['Jacob Henderson', 1], ['Hannah Pierce', 1], ['Thomas Hale', 1]
].map((r) => tagRow(r));

export const TAGGED_PRODUCTS = [
    ['Citadel Tactical Trading Fund', 14], ['Citadel Global Equities Fund', 7]
].map((r) => tagRow(r));

/* ---------- Contacts / Deals ---------- */
const contactRow = ([name, title, last, deals, meetings, emails, outlookOnly]) => Object.assign(
    outlookOnly ? {downloadIcon: 'utility:download'} : {},
    {dynamicIcon: 'utility:people', ContactsReferencesUrl: PLACEHOLDER, ContactsReferences: name, role: title, lastInteractionDate: last,
        dealUrl: PLACEHOLDER, deal: String(deals), MeetingsCallsUrl: PLACEHOLDER, MeetingsCalls: String(meetings), eamilUrl: PLACEHOLDER, eamil: String(emails)}
);
export const CONTACTS = [
    ['Sophia Bennett', 'Head of Investor Relations', '09/09/2026', 1, 6, 9, false],
    ['Anna Müller', 'Chief Operating Officer', '09/30/2026', 1, 1, 0, false],
    ['David Chen', 'Chief Compliance Officer', '09/30/2026', 1, 1, 0, false],
    ['Michael Sanderson', 'Portfolio Manager, Tactical Trading', '09/09/2026', 1, 1, 0, false],
    ['Jonathan Carter', 'Senior Partner', '07/22/2026', 2, 2, 0, false],
    ['Elena Brooks', 'Chief Financial Officer', '03/11/2026', 0, 1, 1, false],
    ['Richard Hamilton', 'Treasury Manager', '02/26/2025', 0, 0, 2, true]
].map(contactRow);

// Shared "columns" render Stage and Highest Stage from the same field; both are equal for these deals.
export const DEALS = [
    {dealName: 'Project Screens', dealUrl: ORG + 'navpeII__Pipeline__c/a0F8c00000jfUxmEAE/view', status: 'Full DD', date: '10/27/2026'},
    {dealName: 'Project Keel', dealUrl: PLACEHOLDER, status: 'Approved', date: '01/22/2025'}
];

/* ---------- Connections (connectionsPopupCLP) ---------- */
export const CONNECTIONS_INTERNAL = [
    ['Lauren Murphy', 'Analyst', '10/28/2026', 'Lead analyst on Project Screens and monitoring analyst for Citadel Global Equities Fund.', 2, 12, 3],
    ['Robert Lozano', 'Director', '10/28/2026', 'Deal lead on Project Screens; presented to IC on 27 Oct; CalPERS contact for the fund.', 2, 5, 0],
    ['Robert Jones', 'Vice President', '09/30/2026', 'Led ODD onsite in Miami and the Global Equities Fund onboarding.', 2, 2, 1],
    ['Christine Wilkinson', 'Partner', '10/27/2026', 'Chaired the Project Screens IC meeting.', 1, 1, 0]
].map(([name, role, last, note, funds, mc, emails]) => ({
    nameUrl: PLACEHOLDER, name, role, dealuser: String(funds), MeetingsCalls: String(mc), emails: String(emails),
    interactionnameTypeUrl: PLACEHOLDER, interactionnameType: note, interactiondateURL: PLACEHOLDER, interactiondateType: last, interactiondateTypeDate: last, lastInteractionDate: last
}));

export const CONNECTIONS_EXTERNAL = [
    ['Mark Ellison', 'ExodusPoint Capital Management', 'Head of Risk', '08/12/2026', 'Former Citadel risk PM (2017–2024); reference on the risk framework.', 1, 1, 0],
    ['Priya Raman', 'Two Sigma', 'Portfolio Manager', '08/19/2026', 'Former Citadel macro PM; reference on Tactical Trading team and capacity.', 1, 1, 0],
    ['Karen Doyle', 'Northgate Fund Services', 'Relationship Manager', '08/26/2026', 'Fund administrator reference on NAV and controls.', 1, 1, 0],
    ['Oliver Brandt', 'Marshall Wace', 'Partner', '08/28/2026', 'Former Citadel colleague of the Tactical Trading CIO; reference on culture and team.', 1, 1, 0],
    ['Jacob Henderson', 'CalPERS', 'Senior Portfolio Manager', '10/28/2026', 'Asked about access to Citadel Tactical Trading Fund through the JPM platform.', 1, 1, 0],
    ['Hannah Pierce', 'Cambridge Associates', 'Senior Investment Director, Hedge Fund Research', '10/28/2026', 'Shared Cambridge Associates\' research view on Citadel Tactical Trading Fund.', 1, 0, 1]
].map(([name, firm, role, last, note, funds, mc, email]) => ({
    name, nameUrl: PLACEHOLDER, legalNameType: firm, LegalNameUrl: FIRM_IDS[firm] ? accountUrl(FIRM_IDS[firm]) : PLACEHOLDER, role,
    deal: String(funds), mc: String(mc), email: String(email), dynamicIcon: '',
    interactiondateType: last, interactiondateURL: PLACEHOLDER, lastInteractionDate: last, interactionnameTypeUrl: PLACEHOLDER, interactionnameType: note
}));