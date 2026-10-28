// Demo content for the Cirrus WM theme pages shown to dmatthews: Theme "ESG – Energy" (Theme__c a0p8c000007se6OAAQ),
// per Theme_ESG_Energy_v1a.html, plus the record sets in hfThemesWMData (Healthcare Technology, Global Macro,
// Emerging Markets – Asia). Data only. esgEnergyThemeWM / esgEnergyThemeWMTab call dataFor(recordId) and render
// nothing on any other record. Nothing here is written to the org.
import { HEALTHCARE, GLOBAL_MACRO, EM_ASIA } from 'c/hfThemesWMData';


// Pill / tag types -> SLDS icon names
export const PILL_ICON = {
    contact: 'standard:contact',
    account: 'standard:account',
    user: 'standard:user',
    c20: 'custom:custom20',
    c34: 'custom:custom34',
    c47: 'custom:custom47'
};
const T_DATE = 'standard:date_input';
const T_CALL = 'standard:call';
const T_EMAIL = 'standard:email';

const REC = {
    name: 'ESG – Energy',
    description: "Cirrus's energy transition hedge fund programme. Tracks research, due diligence and monitoring of managers in renewables, power, carbon and transition credit, plus the LPs we share ideas with.",
    team: 'Robert Lozano, Lauren Murphy, Robert Jones, Christine Wilkinson',
    details: { lastMod: ['Robert Lozano', '8/1/2023, 3:19 AM'], created: ['Robert Lozano', '4/24/2023, 1:47 AM'], owner: 'Robert Lozano', rank: '1' },
    allCount: 52
};

const THEME_TEAM = [
    ['Robert Lozano', 'Director', 'Lead'],
    ['Christine Wilkinson', 'Senior Partner', 'Team Member'],
    ['Lauren Murphy', 'Analyst', 'Team Member'],
    ['Robert Jones', 'Vice President, Operational DD', 'Team Member']
];
export const PEOPLE = ['Alice Jonas', 'Robert Lozano', 'Christine Wilkinson', 'Mark Stanley', 'Michele Chandler', 'Laruen Murphy', 'Jonathan Carter', 'Sophia Bennett'];

/* interactionCard — 4 cards */
const CARDS = [
    { date: '10/22/2026', subject: 'Call: GreenBridge – side letter terms', notes: 'MFN on fees agreed; USD 100m capacity held. Legal review before IC on 11/12.' },
    { date: '10/19/2026', subject: 'Meeting: Equinox – Carbon & Climate Fund intro', notes: 'First meeting. EU, UK and California carbon; follow-ups on liquidity and roll methodology.' },
    { date: '10/14/2026', subject: 'Email: RE: Borealis Q3 letter and capacity', notes: 'Q3 +4.2%, YTD +9.8%. USD 50m held for Cirrus until 12/15.' },
    { date: '10/06/2026', subject: 'Meeting: GreenBridge ODD site visit', notes: 'Controls satisfactory. One finding: no named CFO backup.' }
];
/* card viewer — 4 slides, opens on slide 2 */
const CARD_SLIDES = [
    { icon: T_CALL, type: 'Call', subject: CARDS[0].subject, notes: CARDS[0].notes, user: 'Robert Lozano', date: '10/22/2026', tags: [['Marcus Hale', 'contact'], ['GreenBridge Capital', 'account']] },
    { icon: T_DATE, type: 'Meeting', subject: CARDS[1].subject, notes: CARDS[1].notes, user: 'Robert Lozano', date: '10/19/2026', tags: [['Hannah Lindqvist', 'contact'], ['Equinox Alpha Group', 'account']] },
    { icon: T_EMAIL, type: 'Email', subject: CARDS[2].subject, notes: CARDS[2].notes, user: 'Lauren Murphy', date: '10/14/2026', tags: [['Thomas Becker', 'contact'], ['Borealis Capital', 'account']] },
    { icon: T_DATE, type: 'Meeting', subject: CARDS[3].subject, notes: CARDS[3].notes, user: 'Robert Jones', date: '10/06/2026', tags: [['Elena Vasquez', 'contact'], ['GreenBridge Capital', 'account']] }
];
/* View All viewer — 3 slides, opens on slide 2, "Assigned To" */
const VA_SLIDES = [
    { icon: T_DATE, type: 'Call', subject: CARDS[0].subject, notes: CARDS[0].notes, user: 'Robert Lozano', date: '10/22/2026', tags: [['Marcus Hale', 'contact'], ['GreenBridge Capital', 'account']] },
    { icon: T_DATE, type: 'Meeting', subject: CARDS[1].subject, notes: CARDS[1].notes, user: 'Robert Lozano', date: '10/19/2026', tags: [['Hannah Lindqvist', 'contact'], ['Equinox Alpha Group', 'account']] },
    { icon: T_DATE, type: 'Email', subject: CARDS[2].subject, notes: CARDS[2].notes, user: 'Lauren Murphy', date: '10/14/2026', tags: [['Thomas Becker', 'contact'], ['Borealis Capital', 'account']] }
];
/* View All table — "All Interactions With ESG – Energy." */
const INTERACTIONS = [
    ['10/22/2026', 'Call: GreenBridge – side letter terms', 'MFN on fees agreed; USD 100m capacity held. Legal review before IC on 11/12.', 'Marcus Hale', 'GreenBridge Capital'],
    ['10/19/2026', 'Meeting: Equinox – Carbon & Climate Fund intro', 'First meeting. EU, UK and California carbon; follow-ups on liquidity and roll methodology.', 'Hannah Lindqvist', 'Equinox Alpha Group'],
    ['10/14/2026', 'Email: RE: Borealis Q3 letter and capacity', 'Q3 +4.2%, YTD +9.8%. USD 50m held for Cirrus until 12/15.', 'Thomas Becker', 'Borealis Capital'],
    ['10/06/2026', 'Meeting: GreenBridge ODD site visit', 'Controls satisfactory. One finding: no named CFO backup.', 'Elena Vasquez', 'GreenBridge Capital'],
    ['10/02/2026', 'Email: Solaris DDQ and audited financials', 'Received 2026 DDQ and FY2025 audited statements. Factor and sector exposure analysis to follow.', 'David Okafor', 'Solaris Investment Group'],
    ['09/24/2026', 'Call: Reference – former GreenBridge analyst', 'Off-list reference. Strict 25% cap per sub-sector and fast loss-cutting; reliance on a sole CIO flagged.', '', 'GreenBridge Capital']
].map(([date, subject, notes, people, tags]) => ({ date, subject, notes, people, tags }));
/* View All › Participants / Tags → "Tagged" (hard-coded list) */
export const TAGGED = [['Davis Bergson', 'account'], ['Alfonos Vaccaro', 'user']].concat(Array(6).fill(['Davis Bergson', 'account']));

/* Categories data (static resources in the HTML) */
const CLIPS = [
    { entityType: 'Carbon markets – liquidity check', summary: '', notes: 'EU carbon is deep; UK and California thinner. Equinox needs per-market limits.', interactionNotesType: 'From the 10/19 Equinox intro meeting with Hannah Lindqvist.', date: '10/20/2026' },
    { entityType: 'Q3 2026 energy transition HF peer review', summary: '', notes: 'Peer group +6.1% YTD. GreenBridge and Borealis top quartile; Solaris flat.', interactionNotesType: 'Built from Q3 letters received 10/08–10/14; shared with Harbourview Foundation.', date: '10/16/2026' },
    { entityType: 'Power trading funds – capacity watch', summary: '', notes: 'Borealis soft-closes at USD 3.5bn. Capacity held only until 12/15.', interactionNotesType: "From Thomas Becker's 10/14 email on Q3 results and capacity.", date: '10/14/2026' },
    { entityType: 'GreenBridge ODD – site visit takeaways', summary: '', notes: 'No material issues. Recommend a named CFO backup as a condition before IC.', interactionNotesType: "From Robert Jones's 10/06 site visit at GreenBridge.", date: '10/07/2026' },
    { entityType: 'Ardent decline – lessons learned', summary: '', notes: 'Style drift went unnoticed for a year. Drift check added to Initial DD.', interactionNotesType: 'From the 06/30 Pre-IC meeting where Project Ember was declined.', date: '07/02/2026' }
];
const DS = {
    clips: CLIPS,
    hf: [
        { entityType: 'GreenBridge Capital', relationshipOwnerType: 'Robert Lozano', addTierType: '1', interactionNotesType: 'Side letter agreed in principle on 10/22; USD 100m capacity held. Full DD, IC on 11/12.' },
        { entityType: 'Borealis Capital', relationshipOwnerType: 'Lauren Murphy', addTierType: '1', interactionNotesType: 'Q3 +4.2%, YTD +9.8%. Soft close at USD 3.5bn; capacity held until 12/15. Pre-IC.' },
        { entityType: 'HavenRock Strategies', relationshipOwnerType: 'Robert Lozano', addTierType: '1', interactionNotesType: 'Invested USD 75m in Green Credit Opportunities; onboarding completed in September.' },
        { entityType: 'Solaris Investment Group', relationshipOwnerType: 'Lauren Murphy', addTierType: '2', interactionNotesType: 'DDQ and FY2025 audit received 10/02. Factor analysis under way.' },
        { entityType: 'Equinox Alpha Group', relationshipOwnerType: 'Robert Lozano', addTierType: '2', interactionNotesType: 'Intro to Carbon & Climate Fund on 10/19. Liquidity questions outstanding.' },
        { entityType: 'Altura Capital Partners', relationshipOwnerType: 'Lauren Murphy', addTierType: '2', interactionNotesType: 'Stress test data requested on smaller convertible issues.' },
        { entityType: 'Meridian Capital Partners', relationshipOwnerType: 'Christine Wilkinson', addTierType: '3', interactionNotesType: 'Climate Macro Fund launched 2024. Monitoring until a three-year record.' },
        { entityType: 'Cerulean Asset Management', relationshipOwnerType: 'Christine Wilkinson', addTierType: '3', interactionNotesType: 'On watch list for grid software and power semiconductor exposure.' },
        { entityType: 'Northwind Energy Partners', relationshipOwnerType: 'Robert Jones', addTierType: '3', interactionNotesType: 'Intro meeting requested by placement agent.' },
        { entityType: 'Ardent Capital Management', relationshipOwnerType: 'Robert Lozano', addTierType: '3', interactionNotesType: 'Declined June 2026: fossil fuel net long exposure outside the mandate.' }
    ],
    lp: [
        { entityType: "Lakeshore Teachers' Retirement System", relationshipOwnerType: 'Christine Wilkinson', addTierType: '1', interactionNotesType: 'Public pension, USD 68bn. GreenBridge investor; gave a reference in September.' },
        { entityType: 'Alder Family Office', relationshipOwnerType: 'Robert Lozano', addTierType: '1', interactionNotesType: 'Invested in HavenRock Green Credit alongside Cirrus in 2026.' },
        { entityType: 'Northgate University Endowment', relationshipOwnerType: 'Lauren Murphy', addTierType: '2', interactionNotesType: 'Also reviewing Borealis; open to sharing DD work.' },
        { entityType: 'Gulf Horizon Investment Authority', relationshipOwnerType: 'Robert Lozano', addTierType: '2', interactionNotesType: 'Building an energy transition programme; evaluating Borealis and Equinox.' },
        { entityType: 'Harbourview Foundation', relationshipOwnerType: 'Christine Wilkinson', addTierType: '2', interactionNotesType: 'Climate mission. Swaps manager ideas with Cirrus each quarter.' },
        { entityType: 'Pacific Crest Insurance Group', relationshipOwnerType: 'Robert Jones', addTierType: '3', interactionNotesType: 'Looking for capital-efficient credit; interested in HavenRock and Altura.' }
    ],
    fund: [
        { DealName: 'GreenBridge Energy Transition Fund', relationshipOwnerType: 'Robert Lozano', addTierType: '1', firmNameType: 'GreenBridge Capital', InteractionNoteType: '10/22 call with Marcus Hale: MFN on fees agreed, USD 100m capacity held. IC on 11/12.' },
        { DealName: 'Borealis Power & Commodities Fund', relationshipOwnerType: 'Lauren Murphy', addTierType: '1', firmNameType: 'Borealis Capital', InteractionNoteType: '10/14 email from Thomas Becker: Q3 +4.2%, YTD +9.8%; capacity held until 12/15.' },
        { DealName: 'HavenRock Green Credit Opportunities', relationshipOwnerType: 'Robert Lozano', addTierType: '1', firmNameType: 'HavenRock Strategies', InteractionNoteType: '09/15 onboarding wrap-up with Karen Whitfield; first monitoring call set for Q4.' },
        { DealName: 'Solaris Clean Tech Market Neutral', relationshipOwnerType: 'Lauren Murphy', addTierType: '2', firmNameType: 'Solaris Investment Group', InteractionNoteType: '10/02 email from David Okafor with 2026 DDQ and FY2025 audit.' },
        { DealName: 'Altura Transition Convertibles Fund', relationshipOwnerType: 'Lauren Murphy', addTierType: '2', firmNameType: 'Altura Capital Partners', InteractionNoteType: '09/28 call with Samuel Ortiz; stress test data requested on smaller issues.' },
        { DealName: 'Equinox Carbon & Climate Fund', relationshipOwnerType: 'Robert Lozano', addTierType: '2', firmNameType: 'Equinox Alpha Group', InteractionNoteType: '10/19 intro meeting with Hannah Lindqvist; liquidity and roll questions sent.' },
        { DealName: 'Meridian Climate Macro Fund', relationshipOwnerType: 'Christine Wilkinson', addTierType: '3', firmNameType: 'Meridian Capital Partners', InteractionNoteType: '10/12 catch-up with Nadia Farouk; track record still short.' },
        { DealName: 'Ardent Energy Fund', relationshipOwnerType: 'Robert Lozano', addTierType: '3', firmNameType: 'Ardent Capital Management', InteractionNoteType: '06/30 decline letter sent after Pre-IC.' }
    ],
    deals: [
        { entityType: 'Project Kestrel', firmNameType: 'Equinox Alpha Group', stage: 'Research', description: 'Equinox Carbon & Climate Fund. Liquidity outside EU carbon is the main question.', interactionNotesType: '10/19 intro meeting with Hannah Lindqvist.', interactiondateType: '10/19/2026' },
        { entityType: 'Project Summit', firmNameType: 'Meridian Capital Partners', stage: 'Research', description: 'Meridian Climate Macro Fund. Monitor until three years of returns.', interactionNotesType: '10/12 catch-up with Nadia Farouk.', interactiondateType: '10/12/2026' },
        { entityType: 'Project Helios', firmNameType: 'Solaris Investment Group', stage: 'Initial DD', description: 'Solaris Clean Tech Market Neutral. Factor analysis under way.', interactionNotesType: '10/02 DDQ and audit received from David Okafor.', interactiondateType: '10/02/2026' },
        { entityType: 'Project Granite', firmNameType: 'Altura Capital Partners', stage: 'Initial DD', description: 'Altura Transition Convertibles Fund. Liquidity of smaller issues is the concern.', interactionNotesType: '09/28 call with Samuel Ortiz; stress test data requested.', interactiondateType: '09/28/2026' },
        { entityType: 'Project Aurora', firmNameType: 'GreenBridge Capital', stage: 'Full DD', description: 'GreenBridge Energy Transition Fund. IC 11/12, USD 100m.', interactionNotesType: '10/22 side letter call with Marcus Hale; ODD site visit 10/06.', interactiondateType: '09/14/2026' },
        { entityType: 'Project Tideline', firmNameType: 'Borealis Capital', stage: 'Pre-IC', description: 'Borealis Power & Commodities Fund. Pre-IC memo drafted.', interactionNotesType: '10/14 Q3 letter and capacity terms from Thomas Becker.', interactiondateType: '08/25/2026' },
        { entityType: 'Project Ember', firmNameType: 'Ardent Capital Management', stage: 'Declined', description: 'Ardent Energy Fund. Drift to fossil fuel longs.', interactionNotesType: '06/30 decline letter sent after Pre-IC.', interactiondateType: '06/30/2026' },
        { entityType: 'Project Cove', firmNameType: 'HavenRock Strategies', stage: 'Approved', description: 'HavenRock Green Credit Opportunities. USD 75m allocated.', interactionNotesType: '09/15 onboarding wrap-up with Karen Whitfield.', interactiondateType: '04/15/2026' }
    ],
    con: [
        { entityType: 'Marcus Hale', firmNameType: 'GreenBridge Capital', relationshipOwnerType: 'Robert Lozano', addTierType: '1', InteractionNoteType: 'Side letter call 10/22: MFN on fees, capacity confirmed.' },
        { entityType: 'Hannah Lindqvist', firmNameType: 'Equinox Alpha Group', relationshipOwnerType: 'Robert Lozano', addTierType: '2', InteractionNoteType: 'Presented the Carbon & Climate Fund on 10/19.' },
        { entityType: 'Thomas Becker', firmNameType: 'Borealis Capital', relationshipOwnerType: 'Lauren Murphy', addTierType: '1', InteractionNoteType: 'Sent Q3 letter and capacity terms on 10/14.' },
        { entityType: 'David Okafor', firmNameType: 'Solaris Investment Group', relationshipOwnerType: 'Lauren Murphy', addTierType: '2', InteractionNoteType: 'Sent DDQ and audited financials on 10/02.' },
        { entityType: 'Elena Vasquez', firmNameType: 'GreenBridge Capital', relationshipOwnerType: 'Robert Lozano', addTierType: '1', InteractionNoteType: 'Founder and CIO. Primary contact on Project Aurora.' },
        { entityType: 'Graham Whitaker', firmNameType: "Lakeshore Teachers' Retirement System", relationshipOwnerType: 'Christine Wilkinson', addTierType: '1', InteractionNoteType: 'Allocator reference on GreenBridge in September.' },
        { entityType: 'Karen Whitfield', firmNameType: 'HavenRock Strategies', relationshipOwnerType: 'Robert Lozano', addTierType: '1', InteractionNoteType: 'PM of Green Credit Opportunities; first monitoring call due in Q4.' },
        { entityType: 'Samuel Ortiz', firmNameType: 'Altura Capital Partners', relationshipOwnerType: 'Lauren Murphy', addTierType: '2', InteractionNoteType: 'CIO; owns the stress test request.' },
        { entityType: 'Priya Raman', firmNameType: 'Borealis Capital', relationshipOwnerType: 'Lauren Murphy', addTierType: '2', InteractionNoteType: 'Head of Power Trading; walked through European and US books.' },
        { entityType: 'Nadia Farouk', firmNameType: 'Meridian Capital Partners', relationshipOwnerType: 'Christine Wilkinson', addTierType: '3', InteractionNoteType: 'Partner leading the Climate Macro Fund launch.' }
    ],
    files: [
        { entityType: 'GreenBridge_Side_Letter_Draft_v3.docx', addedToThemeOnType: '10/22/2026', interactionNotesType: 'Sent by Marcus Hale after the 10/22 side letter call.' },
        { entityType: 'Energy_Transition_HF_Peer_Review_Q3_2026.xlsx', addedToThemeOnType: '10/16/2026', interactionNotesType: 'Prepared by Lauren Murphy from Q3 manager letters.' },
        { entityType: 'Borealis_Q3_2026_Investor_Letter.pdf', addedToThemeOnType: '10/14/2026', interactionNotesType: "Attached to Thomas Becker's 10/14 email." },
        { entityType: 'GreenBridge_ODD_Site_Visit_Report_Oct2026.pdf', addedToThemeOnType: '10/07/2026', interactionNotesType: "Robert Jones's report from the 10/06 site visit." },
        { entityType: 'Solaris_DDQ_2026.pdf', addedToThemeOnType: '10/02/2026', interactionNotesType: "Attached to David Okafor's 10/02 email." }
    ]
};

/* Section columns: [label, field, width, kind]. kind: btn = blue button, tb = black text button,
   url = hyperlink (inert), txt = plain text, log = Log Notes icon */
const LOG = ['Log Notes', '', 85, 'log'];
const COLS = {
    clips: [['Name', 'entityType', 0, 'btn'], ['Notes', 'notes', 380, 'tb'], ['Interaction  Notes', 'interactionNotesType', 320, 'tb'], ['Date', 'date', 120, 'tb']],
    pe: [['Firm Name', 'entityType', 0, 'btn'], ['Relationship Owner', 'relationshipOwnerType', 0, 'tb'], ['Tier', 'addTierType', 60, 'tb'], ['Interaction  Notes', 'interactionNotesType', 400, 'url'], LOG],
    lp: [['Firm Name', 'entityType', 0, 'url'], ['Relationship Owner', 'relationshipOwnerType', 0, 'tb'], ['Tier', 'addTierType', 60, 'tb'], ['Interaction  Notes', 'interactionNotesType', 400, 'url'], LOG],
    fund: [['Fund Name', 'DealName', 0, 'url'], ['Relationship Owner', 'relationshipOwnerType', 0, 'tb'], ['Tier', 'addTierType', 60, 'tb'], ['Firm Name', 'firmNameType', 0, 'url'], ['Interaction  Notes', 'InteractionNoteType', 400, 'btn'], LOG],
    deals: [['Deal Name', 'entityType', 0, 'btn'], ['Firm Name', 'firmNameType', 0, 'url'], ['Stage', 'stage', 0, 'txt'], ['Comments', 'description', 300, 'tb'], ['Interaction  Notes', 'interactionNotesType', 280, 'tb'], ['Date Received', 'interactiondateType', 0, 'tb'], LOG],
    contacts: [['Contact Name', 'entityType', 0, 'url'], ['Firm Name', 'firmNameType', 0, 'url'], ['Relationship Owner', 'relationshipOwnerType', 0, 'tb'], ['Tier', 'addTierType', 60, 'tb'], ['Interaction  Notes', 'InteractionNoteType', 400, 'btn'], LOG],
    files: [['Name', 'entityType', 380, 'url'], ['Added To Theme On', 'addedToThemeOnType', 0, 'tb'], ['Interaction  Notes', 'interactionNotesType', 400, 'tb'], LOG]
};
export const CATS = [
    { key: 'clips', label: 'Clips', cols: COLS.clips },
    { key: 'hf', label: 'Hedge Funds', cols: COLS.pe },
    { key: 'lp', label: 'LP', cols: COLS.lp },
    { key: 'fund', label: 'Fund', cols: COLS.fund },
    { key: 'deals', label: 'Deals', cols: COLS.deals },
    { key: 'con', label: 'Contacts', cols: COLS.contacts },
    { key: 'files', label: 'Files', cols: COLS.files }
];
export const SORT_GRID = ['Last Interaction Date', 'Add To Theme', 'Last Modified Date', 'Firm Name', 'Tier'];
export const SORT_VIEW = ['Last Interaction Date', 'Add To Theme', 'Last Modified Date', 'Revenue', 'Firm Name', 'Tier', 'Employees'];

/* Events note pop-up: tag / @mention list, Task notes, Suggested Tags */
export const TAG_LIST = [['Polyzen', 'account'], ['Disruptel', 'account'], ['Talkdesk', 'account'], ['Senture', 'account'], ['Spinitar', 'account'], ['Houlihan Lokey', 'account'], ['Piper Sandler', 'account'], ['William Blair & Company', 'account'], ['D. A. Davidson', 'account'], ['Deutche Bank', 'account'],
    ['Peter Walter', 'contact'], ['Mark Fisher', 'contact'], ['David Kindred', 'contact'], ['Darryl Santos', 'contact'], ['Erin Gruber', 'contact'], ['Steven Malone', 'contact'],
    ['Project Screens', 'c47'], ['Project Morada', 'c47'], ['Project Cue', 'c47'], ['Project Pearl', 'c47'], ['Project Radial', 'c47'],
    ['BPO Services', 'c20'], ['Customer Experience (AI)', 'c20'], ['Legal Process Outsourcing (LPO)', 'c20'], ['Procurement/Group Purchasing Organizations (GPO)', 'c20']];
export const TASK_TAGS = ['Account', 'Business', 'Counters', 'Development', 'Industry', 'Agency'].map((n) => [n, 'account']);
export const TASK_NOTES = 'Good call with Chris Powers. \n\nKnows a company called ResultsCX well, believes it’s an actionable Customer Support/Experience player. ResultsCX has a gap with TLK Group can full, as it focuses on front end BPO. \n\nAlso mentioned USA 800 as a Healthcare BPO specialist and will connect us with a couple of Houlihan Lokey guys in Europe, re: Senture \n\n  Best, \n  Christine Wilkinson';
export const SUGGESTED = [['Chris Powers', 'Contact', 'contact'], ['ResultsCX', 'Company', 'account'], ['TLK Group', 'Company', 'user'], ['USA 800', 'Company', 'account'], ['Senture', 'Company', 'account']];
export const LOG_SUGGESTED = [['Madelyn Passaquindici', 'Company', 'account'], ['Madelyn Passaquindici', 'Company', 'account'], ['Madelyn Passaquindici', 'Contact', 'user'], ['Madelyn Passaquindici', 'Company', 'user'], ['Madelyn Passaquindici', 'Contact', 'account'], ['Madelyn Passaquindici', 'Contact', 'user']];
export const CARD_NOTE_TAGS = ['Eric Siegert', 'Chris Powers', 'Todd Carter'];
export const CREATE_RECORDS = ['Adam Smith', 'Insightly', 'Shutterfly'];

/* Add To Theme search lists */
export const THEMES = ['ESG - Energy', 'Technology and Healthcare', 'AI-driven Investment', 'Energy Transition and Renewables', 'Equity Long-Short Strategies', 'Reduced Focus on High-Yield Debt', 'BPO Services', 'Customer Experience (AI)'];
export const EMAIL_CONTACT_NAMES = ['Jonathan Stott', 'John LaRocca', 'Bradley Reed', 'Constantine Skarvelis', 'Charles Engros', 'Bradley Edmister', 'Barbara Shander', 'Eric Tajcher', 'Colby Smith', 'Martin Lipton', 'Bruce Biegel', 'Gary Bilsland', 'Andrea Joselit', 'Julie Muething', 'Brock Denton', 'Michael Moeddel', 'Avani Desai', 'Brett Paschke', 'Paul Hindsley', 'Meredith Beck', 'Rich Babcock', 'Blaine Raddon', 'Robert Metzger', 'Jo Trahms', 'Ellen-Blair Chube', 'William Hunsinger', 'Larry Bastida', 'D. Robert Proffitt', 'Charles Wiebe', 'Greg Widroe', 'Christopher Deaton', 'Michael Nessler', 'Brian Cole', 'Marc Cooper', 'Erin Gruber', 'Chris Powers'];

/* SDG grids (All Firms / All Contacts / My Lists). cols: [label, width, kind] */
const SDG = {
    firms: {
        title: 'Firms', obj: 'Firm', sortCol: 0, notesW: '18.5%',
        ff: ['Firm', 'Record Type', 'Entity Type', 'Tier', 'Industry', 'Website', 'Phone'],
        cols: [['FIRM', '34.7%', 'link'], ['RECORD TYPE', '17.6%', 'link'], ['ENTITY TYPE', '18%'], ['TIER', '6.4%']],
        picks: {
            2: ['Accounting', 'Advisor', 'Asset Manager', 'Bank', 'Boutique M&A', 'Bulge Bracket M&A', 'Business Broker', 'Buyout', 'Company', 'Consultant', 'Endowment', 'Family Office', 'Foundation', 'Fund of Funds', 'High Net Worth Individual', 'Insurance', 'Investment Bank', 'Law Firm', 'Lender', 'Placement Agent', 'Portfolio Company', 'Private Company', 'Private Equity', 'Private Pension', 'Professional Services', 'Public Company', 'Public Pension', 'Secondaries', 'Tax', 'Other'],
            3: ['1', '2', '3']
        },
        rows: [['Alder Family Office', 'LP', 'Family Office', '1'], ['Altura Capital Partners', 'Hedge Fund', 'Convertible Arbitrage', '2'], ['Ardent Capital Management', 'Hedge Fund', 'Equity Long/Short', '3'], ['Borealis Capital', 'Hedge Fund', 'Commodities', '1'], ['Cerulean Asset Management', 'Hedge Fund', 'Equity Long/Short', '3'], ['Equinox Alpha Group', 'Hedge Fund', 'Systematic', '2'], ['GreenBridge Capital', 'Hedge Fund', 'Equity Long/Short', '1'], ['Gulf Horizon Investment Authority', 'LP', 'Sovereign Wealth Fund', '2'], ['Harbourview Foundation', 'LP', 'Foundation', '2'], ['HavenRock Strategies', 'Hedge Fund', 'Credit', '1'], ["Lakeshore Teachers' Retirement System", 'LP', 'Public Pension', '1'], ['Meridian Capital Partners', 'Hedge Fund', 'Global Macro', '3'], ['Northgate University Endowment', 'LP', 'Endowment', '2'], ['Northwind Energy Partners', 'Hedge Fund', 'Equity Long/Short', '3'], ['Pacific Crest Insurance Group', 'LP', 'Insurance', '3'], ['Solaris Investment Group', 'Hedge Fund', 'Market Neutral', '2']]
    },
    contacts: {
        title: 'Contacts', obj: 'Contact', sortCol: -1, notesW: '13.5%',
        ff: ['Contact Name', 'Firm', 'Email', 'Last Touchpoint', 'Title', 'Phone'],
        cols: [['CONTACT NAME', '15.9%', 'link'], ['FIRM', '21.5%', 'link'], ['EMAIL', '29.6%', 'email'], ['LAST TOUCHPOINT', '14.6%']],
        picks: {},
        rows: [['Marcus Hale', 'GreenBridge Capital', 'mhale@greenbridgecap.com', '10/22/2026'], ['Hannah Lindqvist', 'Equinox Alpha Group', 'hlindqvist@equinoxalpha.com', '10/19/2026'], ['Thomas Becker', 'Borealis Capital', 'tbecker@borealiscap.com', '10/14/2026'], ['Nadia Farouk', 'Meridian Capital Partners', 'nfarouk@meridiancp.com', '10/12/2026'], ['Elena Vasquez', 'GreenBridge Capital', 'evasquez@greenbridgecap.com', '10/06/2026'], ['David Okafor', 'Solaris Investment Group', 'dokafor@solarisig.com', '10/02/2026'], ['Samuel Ortiz', 'Altura Capital Partners', 'sortiz@alturacp.com', '09/28/2026'], ['Graham Whitaker', "Lakeshore Teachers' Retirement System", 'gwhitaker@lakeshoretrs.org', '09/24/2026'], ['Karen Whitfield', 'HavenRock Strategies', 'kwhitfield@havenrockllc.com', '09/15/2026'], ['Priya Raman', 'Borealis Capital', 'praman@borealiscap.com', '08/25/2026']]
    },
    lists: {
        title: 'Contacts', obj: 'Contact', sortCol: -1, notesW: '5.3%',
        ff: ['Contact Name', 'Firm', 'Email', 'Phone Number', 'Title'],
        cols: [['CONTACT NAME', '33.4%'], ['FIRM', '12.3%'], ['EMAIL', '14.2%'], ['PHONE NUMBER', '30%']],
        picks: {},
        rows: []
    }
};
/* Details tab: user Ids for the profile photo next to each name (Robert Jones has no user) */
const USER_IDS = {
    'Robert Lozano': '0058c00000AG23yAAD',
    'Lauren Murphy': '0058c00000AG24GAAT',
    'Christine Wilkinson': '0058c00000C0DG3AAN',
    'Michele Chandler': '0058c00000CewwlAAB',
    'Mark Stanley': '0058c00000DjzMvAAJ'
};

/* Per-record sets; the components read everything through dataFor(recordId) */
const ESG_ENERGY = {
    id: 'a0p8c000007se6OAAQ', REC, THEME_TEAM, CARDS, CARD_SLIDES, VA_SLIDES, INTERACTIONS, DS,
    SDG_ROWS: { firms: SDG.firms.rows, contacts: SDG.contacts.rows }
};
const RECORDS = [ESG_ENERGY, HEALTHCARE, GLOBAL_MACRO, EM_ASIA];
const SHARED = { PILL_ICON, PEOPLE, TAGGED, CATS, SORT_GRID, SORT_VIEW, THEMES, EMAIL_CONTACT_NAMES, USER_IDS };
const cache = {};

export const dataFor = (id) => {
    if (!id) return null;
    const id15 = id.substring(0, 15);
    if (!(id15 in cache)) {
        const r = RECORDS.find((x) => x.id.substring(0, 15) === id15);
        cache[id15] = r ? {
            ...SHARED, ...r,
            SDG: {
                firms: { ...SDG.firms, rows: r.SDG_ROWS.firms },
                contacts: { ...SDG.contacts, rows: r.SDG_ROWS.contacts },
                lists: SDG.lists
            }
        } : null;
    }
    return cache[id15];
};
export const isThemeRecord = (id) => !!dataFor(id);
