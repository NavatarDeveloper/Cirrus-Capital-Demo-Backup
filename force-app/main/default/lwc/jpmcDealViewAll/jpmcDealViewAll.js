import { LightningElement, api } from 'lwc';
import * as DEAL from 'c/jpmcProjectScreensData';

const TYPES = [
    { type: 'Email', label: 'Emails' },
    { type: 'Meeting', label: 'Meetings' },
    { type: 'Call', label: 'Calls' },
    { type: 'Task', label: 'Tasks' }
];

// JPMC demo: interactions tagged with Deal "Project Screens" (View All, or a Tagged count when timeRefname is set)
export default class JpmcDealViewAll extends LightningElement {
    @api recordId;
    @api timeRefname = '';

    searchText = '';
    isFilterOpen = false;
    typeFilters = TYPES.map((t) => ({ ...t, checked: true }));

    columns = [
        { label: 'Type', type: 'text', initialWidth: 50, hideDefaultActions: true, cellAttributes: { alignment: 'center', iconName: { fieldName: 'dynamicIcon' } } },
        { label: 'Date', fieldName: 'date', type: 'text', initialWidth: 110, hideDefaultActions: true },
        { label: 'Subject', fieldName: 'nameName', type: 'button', hideDefaultActions: true, typeAttributes: { label: { fieldName: 'nameName' }, variant: 'base', name: 'subject', title: { fieldName: 'nameName' } } },
        { label: 'Details', fieldName: 'Details', type: 'text', initialWidth: 450, hideDefaultActions: true, cellAttributes: { class: 'text-black detail-text' } },
        { label: 'Participants', fieldName: 'Participants', type: 'button', hideDefaultActions: true, typeAttributes: { label: { fieldName: 'Participants' }, variant: 'base', name: 'participanttag', title: { fieldName: 'Participants' } } },
        { label: 'Tags', fieldName: 'Tags', type: 'button', hideDefaultActions: true, typeAttributes: { label: { fieldName: 'Tags' }, variant: 'base', name: 'participanttag', title: { fieldName: 'Tags' } } }
    ];

    get filterName() {
        return decodeURIComponent(this.timeRefname || '');
    }
    get headerText() {
        return this.filterName
            ? 'Interactions With ' + DEAL.DEAL_NAME + ' – ' + this.filterName
            : 'All Interactions With ' + DEAL.DEAL_NAME;
    }
    get allTypes() {
        return this.typeFilters.every((f) => f.checked);
    }
    get rows() {
        const types = this.typeFilters.filter((f) => f.checked).map((f) => f.type);
        const q = this.searchText.toLowerCase();
        return DEAL.viewAllRows(this.filterName).filter((r) => types.includes(r.type)
            && (!q || [r.nameName, r.Details, r.Participants, r.Tags].some((v) => v.toLowerCase().includes(q))));
    }

    handleSearch(event) {
        this.searchText = event.target.value || '';
    }
    toggleFilter() {
        this.isFilterOpen = !this.isFilterOpen;
    }
    closeFilter() {
        this.isFilterOpen = false;
    }
    handleAllTypes(event) {
        this.typeFilters = this.typeFilters.map((f) => ({ ...f, checked: event.target.checked }));
    }
    handleTypeFilter(event) {
        this.typeFilters = this.typeFilters.map((f) => (f.type === event.target.name ? { ...f, checked: event.target.checked } : f));
    }

    handleRowAction(event) {
        const { action, row } = event.detail;
        if (action.name === 'subject') {
            // viewer on the clicked row, arrows walk the rows currently listed
            const subjects = this.rows.map((r) => r.nameName);
            this.template.querySelector('c-jpmc-deal-interaction-viewer').openModal(DEAL.slides(subjects), subjects.indexOf(row.nameName), 'viewall');
        } else if (action.name === 'participanttag') {
            this.template.querySelector('c-all-interaction-pop').openModal();
        }
    }

    // viewer Edit -> Events note (as the Cirrus LP View All viewer)
    handleViewerEdit() {
        this.template.querySelector('c-add-note-meeting-call-email-pop').openModal(this.recordId);
    }
}
