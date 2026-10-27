// JPMC demo content for Deal "Project Screens" (navpeII__Pipeline__c a0F8c00000jfUxmEAE), per Deal_Page_Project_Screens_v1j.
// Data only. The interactions are the Citadel ones (c/jpmcCitadelData) tagged with this deal.
import { INTERACTIONS, CITADEL_ID } from 'c/jpmcCitadelData';

export const DEAL_ID = 'a0F8c00000jfUxmEAE';
export const DEAL_NAME = 'Project Screens';

const ORG = 'https://cirruscapital.lightning.force.com/lightning/r/';
const PLACEHOLDER = 'www.google.com';

const PILL_ICON = {
    contact: 'standard:contact',
    account: 'standard:account',
    user: 'standard:user',
    c20: 'custom:custom20',
    c47: 'custom:custom47'
};
const TYPE_ICON = {
    Call: 'utility:call',
    Email: 'utility:email',
    Meeting: 'utility:date_input',
    Task: 'utility:task'
};
const VIEWER_ICON = {
    Call: 'standard:call',
    Email: 'standard:email',
    Meeting: 'standard:date_input',
    Task: 'standard:date_input'
};

const tagNames = (it) => it.tags.map(([name]) => name);
const people = (it) => it.people.split(',').map((p) => p.trim());
const involves = (it, name) => tagNames(it).includes(name) || people(it).includes(name);

/* Interactions tagged with the deal (newest first) */
export const DEAL_INTERACTIONS = INTERACTIONS.filter((it) => tagNames(it).includes(DEAL_NAME));

/* Interaction cards: latest 4 (single line breaks, as the Citadel cards) */
export function cardInteractions() {
    return DEAL_INTERACTIONS.slice(0, 4).map((it, i) => ({
        id: 'ps-card-' + i,
        badge: it.date,
        icon: TYPE_ICON[it.type],
        iconName: it.type,
        buttonLabel: 'Edit Note',
        utility: 'utility:edit',
        title: it.subject,
        description: it.notes.replace(/\n\n+/g, '\n')
    }));
}

/* Viewer slides for a list of subjects (cards: the 4 card interactions; View All: the rows listed) */
export function slides(subjects) {
    const list = subjects ? subjects.map((s) => DEAL_INTERACTIONS.find((it) => it.subject === s)).filter(Boolean) : DEAL_INTERACTIONS.slice(0, 4);
    return list.map((it) => ({
        heading: it.subject,
        notes: it.notes,
        user: it.user,
        date: it.date,
        type: it.type,
        typeIcon: VIEWER_ICON[it.type],
        pills: it.tags.map(([name, type], i) => ({ id: String(i + 1), pillsIcon: PILL_ICON[type] || PILL_ICON.account, pillsLabel: name }))
    }));
}

/* View All rows; optional filter = firm / contact name from Tagged */
export function viewAllRows(filter) {
    return DEAL_INTERACTIONS.filter((it) => !filter || involves(it, filter)).map((it, i) => ({
        id: 'ps-row-' + i,
        type: it.type,
        dynamicIcon: TYPE_ICON[it.type],
        date: it.date,
        nameName: it.subject,
        Details: it.notes,
        Participants: it.people,
        Tags: tagNames(it).filter((n) => !people(it).includes(n)).join(', ')
    }));
}

/* ---------- Tagged (counts = deal interactions tagged with / involving the name) ---------- */
const count = (name) => String(DEAL_INTERACTIONS.filter((it) => involves(it, name)).length);
const FIRM_URLS = { Citadel: ORG + 'Account/' + CITADEL_ID + '/view' };

export const TAGGED_FIRMS = [
    'Citadel', 'ExodusPoint Capital Management', 'Two Sigma', 'Cambridge Associates', 'Bridgewater Associates',
    'D. E. Shaw & Co.', 'Marshall Wace', 'Millennium Management'
].map((name) => ({ entityType: name, entityTypeUrl: FIRM_URLS[name] || '', tier: count(name) }));

export const TAGGED_CONTACTS = [
    'Sophia Bennett', 'Michael Sanderson', 'Anna Müller', 'David Chen', 'Hannah Pierce', 'Jonathan Carter',
    'Karen Doyle', 'Mark Ellison', 'Oliver Brandt', 'Priya Raman', 'Thomas Hale'
].map((name) => ({ entityType: name, tier: count(name) }));

export const TAGGED_DEALS = [];

export const TAGGED_THEMES = ['Global Macro', 'Hedge Fund Due Diligence 2026', 'Capacity-Constrained Managers']
    .map((name) => ({ entityType: name }));

export const TAGGED_CLIPS = [
    ['Reference Calls – Summary', 'Four references (ExodusPoint, Two Sigma, Marshall Wace, fund administrator): consistent on risk discipline; capacity the main watch point.'],
    ['ODD Onsite – Key Observations', 'Miami onsite with Anna Müller and David Chen: no material findings; controls and valuation policy in line with peers.'],
    ['Pre-IC Findings', 'Investment, ODD and risk workstreams complete; recommend USD 150m subject to capacity reservation in the side letter.']
].map(([name, summary]) => ({ entityType: name, briefType: summary }));

/* ---------- Deal Team ---------- */
export const TEAM_INTERNAL = [
    ['Robert Lozano', 'Director', 'Deal Lead'],
    ['Lauren Murphy', 'Analyst', 'Analyst'],
    ['Robert Jones', 'Vice President', 'Operational Due Diligence'],
    ['Christine Wilkinson', 'Partner', 'IC Chair']
].map(([name, title, role], i) => ({ id: 'ps-int-' + i, ContactsReferences: name, title, role }));

export const TEAM_EXTERNAL = [
    ['Sophia Bennett', 'Head of Investor Relations', 'Primary Contact', 2, 2, 1],
    ['Jonathan Carter', 'Senior Partner', 'Senior Sponsor', 2, 1, 0],
    ['Michael Sanderson', 'Portfolio Manager, Tactical Trading', 'Portfolio Manager', 1, 1, 0],
    ['Anna Müller', 'Chief Operating Officer', 'Operations', 1, 1, 0]
].map(([name, title, role, deals, meetings, emails], i) => ({
    id: 'ps-ext-' + i, dynamicIcon: 'utility:people', ContactsReferencesUrl: PLACEHOLDER, ContactsReferences: name,
    firmurl: FIRM_URLS.Citadel, firm: 'Citadel', title, role, deal: String(deals), MeetingsCalls: String(meetings), eamil: String(emails)
}));
