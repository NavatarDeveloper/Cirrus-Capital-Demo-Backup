import { LightningElement, api } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import * as DEAL from 'c/jpmcProjectScreensData';

const COUNT_COLUMN = {
    label: 'Times Referenced', iconName: 'utility:number_input', type: 'button', initialWidth: 100, hideDefaultActions: true,
    typeAttributes: { label: { fieldName: 'tier' }, variant: 'base', name: 'tier', title: { fieldName: 'tier' } },
    cellAttributes: { alignment: 'center' }
};
const nameColumn = (label, name) => ({
    label, fieldName: 'entityType', type: 'button', hideDefaultActions: true,
    typeAttributes: { label: { fieldName: 'entityType' }, variant: 'base', name, title: { fieldName: 'entityType' } },
    cellAttributes: { class: 'tag-name' }
});

const TAGGED = {
    Firms: { data: DEAL.TAGGED_FIRMS, columns: [nameColumn('Name', 'firm'), COUNT_COLUMN] },
    Contacts: { data: DEAL.TAGGED_CONTACTS, columns: [nameColumn('Name', 'contact'), COUNT_COLUMN] },
    Deals: { data: DEAL.TAGGED_DEALS, columns: [nameColumn('Name', 'deal'), COUNT_COLUMN] },
    Themes: { data: DEAL.TAGGED_THEMES, columns: [Object.assign(nameColumn('Name', 'theme'), { cellAttributes: { class: 'tag-name truncate_text_themes' } })] },
    Clips: {
        data: DEAL.TAGGED_CLIPS,
        columns: [
            Object.assign(nameColumn('Clips', 'clipName'), { initialWidth: 200 }),
            { label: 'Summary', fieldName: 'briefType', type: 'button', hideDefaultActions: true,
                typeAttributes: { label: { fieldName: 'briefType' }, variant: 'base', name: 'clipSummary', title: { fieldName: 'briefType' } },
                cellAttributes: { class: 'text-black' } }
        ]
    }
};

const countButton = (label, icon, field, name) => ({
    label, iconName: icon, type: 'button', initialWidth: 62, hideDefaultActions: true,
    cellAttributes: { alignment: 'center', class: 'text-black-btn' },
    typeAttributes: { label: { fieldName: field }, variant: 'base', name, title: { fieldName: field } }
});
const COLUMNS_INTERNAL = [
    { label: 'Name', fieldName: 'ContactsReferences', type: 'text', hideDefaultActions: true },
    { label: 'Title', fieldName: 'title', type: 'text', hideDefaultActions: true },
    { label: 'Role', fieldName: 'role', type: 'text', hideDefaultActions: true }
];
const COLUMNS_EXTERNAL = [
    { type: 'button', fixedWidth: 30, hideDefaultActions: true, typeAttributes: { iconName: { fieldName: 'dynamicIcon' }, variant: 'base', name: 'connections', title: 'Connections' } },
    { label: 'Name', fieldName: 'ContactsReferences', type: 'button', hideDefaultActions: true, typeAttributes: { label: { fieldName: 'ContactsReferences' }, variant: 'base', name: 'name', title: { fieldName: 'ContactsReferences' } } },
    { label: 'Title', fieldName: 'title', type: 'text', hideDefaultActions: true },
    { label: 'Firm', fieldName: 'firmurl', type: 'url', hideDefaultActions: true, typeAttributes: { label: { fieldName: 'firm' }, target: '_self', tooltip: { fieldName: 'firm' } } },
    { label: 'Role', fieldName: 'role', type: 'text', hideDefaultActions: true },
    countButton('Deals', 'utility:user_role', 'deal', 'deal'),
    countButton('Meetings and Calls', 'utility:event', 'MeetingsCalls', 'call'),
    countButton('Emails', 'utility:email', 'eamil', 'email')
];

// JPMC demo: Acuity tab for Deal "Project Screens" (Deal_Page_Project_Screens_v1j) - Tagged, Interactions, Deal Team
export default class JpmcDealInsights extends NavigationMixin(LightningElement) {
    @api recordId;

    taggedValue = 'Firms';
    teamValue = 'Internal';
    isStyled = false;

    get taggedOptions() {
        return Object.keys(TAGGED).map((k) => ({ label: k, value: k }));
    }
    get teamOptions() {
        return [{ label: 'Internal', value: 'Internal' }, { label: 'External', value: 'External' }];
    }
    get taggedData() {
        return TAGGED[this.taggedValue].data;
    }
    get taggedColumns() {
        return TAGGED[this.taggedValue].columns;
    }
    get taggedTableClass() {
        return (this.taggedValue === 'Clips' ? 'dealTable1' : 'companyTable') + ' shadowremovedatatable';
    }
    get isTaggedEmpty() {
        return this.taggedData.length === 0;
    }
    get isInternal() {
        return this.teamValue === 'Internal';
    }
    get teamData() {
        return this.isInternal ? DEAL.TEAM_INTERNAL : DEAL.TEAM_EXTERNAL;
    }
    // External hides its icon-column header labels; Internal keeps Name / Title / Role
    get teamTableClass() {
        return 'tabcont contactDataTable shadowremovedatatable rt_3' + (this.isInternal ? '' : ' externalTeam');
    }
    get teamColumns() {
        return this.isInternal ? COLUMNS_INTERNAL : COLUMNS_EXTERNAL;
    }

    handleTagged(event) {
        this.taggedValue = event.detail.value;
    }
    handleTeam(event) {
        this.teamValue = event.detail.value;
    }

    // Firm name -> Firm record (only Citadel has a page); count -> interactions tagged with / involving that name
    handleTaggedAction(event) {
        const { action, row } = event.detail;
        if (action.name === 'tier') {
            const compDefinition = {
                componentDef: 'c:jpmcDealViewAll',
                attributes: { recordId: this.recordId, timeRefname: encodeURIComponent(row.entityType) }
            };
            this[NavigationMixin.Navigate]({
                type: 'standard__webPage',
                attributes: { url: '/one/one.app#' + btoa(JSON.stringify(compDefinition)) }
            });
        } else if (action.name === 'firm' && row.entityTypeUrl) {
            this[NavigationMixin.Navigate]({ type: 'standard__webPage', attributes: { url: row.entityTypeUrl } });
        }
    }

    // Same base-component styling as deal_insightsCLP (radio button groups, datatable headers)
    renderedCallback() {
        if (this.isStyled) {
            return;
        }
        this.isStyled = true;
        const style = document.createElement('style');
        style.innerText = `.text-black-btn, .text-black-btn .slds-text-link:hover,.text-black-btn .slds-text-link:focus{
            text-decoration: none !important;
        }
        .text-black button.slds-button{
            color:#000 !important;
            white-space: nowrap !important;
            text-overflow: ellipsis !important;
            max-width: 100% !important;
            display: block !important;
            overflow: hidden !important;
            cursor: text;
        }
        .tag-name button.slds-button{
            white-space: nowrap !important;
            text-overflow: ellipsis !important;
            overflow: hidden !important;
            display: block !important;
            max-width: 100% !important;
            text-align: left !important;
            line-height: 18px !important;
            text-decoration: none !important;
        }
        .tag-name button.slds-button:hover,
        .tag-name button.slds-button:focus{
            text-decoration: underline !important;
            box-shadow: none !important;
        }
        .shadowremovedatatable .slds-th__action {
            background: #f3f3f3 !important;
            box-shadow: none;
        }
        .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>th,
        .shadowremovedatatable .slds-table:not(.slds-no-row-hover) tbody tr:hover>td {
            background: none !important;
            box-shadow: none !important;
        }
        .shadowremovedatatable .slds-button:focus {
            box-shadow: none;
        }
        .radioBtnsInterExter .slds-form-element__label,
        .radioBtns .slds-form-element__label{
            display:none;
        }
        .radioBtns .slds-button.slds-radio_button{
            width:20%;
            display:inline-flex;
        }
        .radioBtns .slds-radio_faux{
            padding: 0px 7px !important;
            width: 100%;
            display: inline-block;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .radioBtns .slds-radio_button-group{
            width:100%;
            border:none !important;
        }
        .radioBtns .slds-radio_button__label,
        .radioBtnsInterExter .slds-radio_button__label{
            display: inline-block;
            width: 100%;
            background: #787878;
            color: #fff;
        }
        .radioBtnsInterExter .slds-button.slds-radio_button{width:100%;display:inline-flex;}
        .radioBtnsInterExter .slds-radio_faux{
            padding: 0px 35px !important;
            width: 100%;
            display: block;
            overflow: hidden;
            text-overflow: ellipsis;
        }
        .addMinus .slds-icon{
            fill: #0176d3;
        }
        .truncate_text_themes .slds-truncate{
            padding-right: 14px;
        }
        .companyTable .slds-table, .dealTable1 .slds-table{
            background: #f3f3f3 !important;
        }
        .slds-table tbody tr{
            height:40px !important;
        }
        .slds-th__action{font-size: 12px; color: #3E3E3C; font-weight: 700}
        .contactDataTable td .slds-icon{fill: #0070D2}
        .companyTable table tr th:nth-child(2) .slds-th__action .slds-truncate,
        .externalTeam table tr th:nth-last-child(-n+3) .slds-th__action .slds-truncate{display: none}
        .slds-grid_vertical-align-center{display: flex;justify-content: center;}
        @media (max-width: 64em) {
            .radioBtns .slds-button.slds-radio_button{
                width: initial;
                display: grid;
                grid-auto-columns: auto;
            }
            .radioBtns .slds-radio_faux{
                padding: 0px 0.51em 0px 0.51em !important;
                font-size: 12px;
            }
            .radioBtnsInterExter .slds-radio_faux{
                padding: 0px 14px !important;
            }
        }`;
        this.template.querySelector('.main-Container-deal').appendChild(style);
    }
}