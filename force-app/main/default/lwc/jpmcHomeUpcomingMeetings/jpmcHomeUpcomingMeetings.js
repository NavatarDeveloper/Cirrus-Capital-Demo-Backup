import { LightningElement, wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import { refreshApex } from '@salesforce/apex';
import USER_TIME_ZONE from '@salesforce/i18n/timeZone';
import getUpcomingMeetings from '@salesforce/apex/JpmcHomeMeetingsController.getUpcomingMeetings';
import getSdgRecordId from '@salesforce/apex/JpmcHomeMeetingsController.getSdgRecordId';
import getInteractionNote from '@salesforce/apex/JpmcInteractionNoteController.getNote';

// Tag icon per object (Funds use the account icon, as on the Home page HTML)
const TAG_ICONS = {
    Account: 'standard:account',
    Contact: 'standard:contact',
    User: 'standard:user',
    navpeII__Fund__c: 'standard:account',
    Theme__c: 'custom:custom20'
};

// Fields offered by "Manage fields"
const FIELDS = [
    { fieldName: 'subject', label: 'Subject', type: 'subject' },
    { fieldName: 'startDateTime', label: 'Start Date', type: 'datetime' },
    { fieldName: 'endDateTime', label: 'End Date', type: 'datetime' },
    { fieldName: 'location', label: 'Location', type: 'text' },
    { fieldName: 'name', label: 'Name', type: 'text' },
    { fieldName: 'relatedToName', label: 'Related To', type: 'text' },
    { fieldName: 'organizerName', label: 'Owner', type: 'text' },
    { fieldName: 'createdDate', label: 'Created Date', type: 'datetime' },
    { fieldName: 'lastModifiedDate', label: 'Last Modified Date', type: 'datetime' }
];
const DEFAULT_FIELDS = ['subject', 'startDateTime', 'endDateTime'];
const DEFAULT_WIDTHS = { subject: '30%', startDateTime: '34%', endDateTime: '36%' };
const FIELDS_STORAGE_KEY = 'jpmcHomeUpcomingMeetings.fields';

/**
 * JPMC Home page "Upcoming Meetings": same look and header icons as the navpeII SDG grid
 * (Manage fields, Setup, Toggle Filters, Reload), plus a meeting pop-up with Edit Note,
 * which opens the standard Events note screen.
 */
export default class JpmcHomeUpcomingMeetings extends NavigationMixin(LightningElement) {
    showNoteTemplate = true;
    isCollapsed = false;
    isLoading = true;
    errorMessage;
    meetings = [];
    selectedMeeting;
    sortField;
    sortAscending = true;
    wiredResult;
    sdgRecordId;
    visibleFields = DEFAULT_FIELDS;
    showFilters = false;
    filters = {};
    isManageFieldsOpen = false;
    draftFields = [];

    connectedCallback() {
        this.visibleFields = this.loadVisibleFields();
    }

    @wire(getUpcomingMeetings)
    wiredMeetings(result) {
        this.wiredResult = result;
        if (result.data) {
            this.meetings = result.data.map(meeting => this.toRow(meeting));
            this.errorMessage = undefined;
            this.isLoading = false;
        } else if (result.error) {
            this.meetings = [];
            this.errorMessage = result.error.body ? result.error.body.message : result.error.message;
            this.isLoading = false;
        }
    }

    @wire(getSdgRecordId)
    wiredSdgRecordId({ data }) {
        this.sdgRecordId = data;
    }

    toRow(meeting) {
        return {
            ...meeting,
            nameLabel: meeting.nameFirm ? `(${meeting.nameFirm})` : '',
            hasDescription: !!meeting.description,
            dateTimeZone: meeting.isAllDay ? 'UTC' : undefined,
            attendees: (meeting.attendees || []).map((attendee, index) => ({ ...attendee, key: `${attendee.recordId}-${index}` })),
            tags: (meeting.tags || []).map(tag => ({ ...tag, iconName: TAG_ICONS[tag.objectName] || 'standard:record' }))
        };
    }

    /* ---------- columns, filters, rows ---------- */

    get columns() {
        const useDefaultWidths = this.visibleFields.join() === DEFAULT_FIELDS.join();
        return this.visibleFields
            .map(fieldName => FIELDS.find(field => field.fieldName === fieldName))
            .filter(field => field)
            .map(field => {
                const isSorted = field.fieldName === this.sortField;
                return {
                    ...field,
                    isDateFilter: field.type === 'datetime',
                    filterValue: this.filters[field.fieldName] || '',
                    widthStyle: useDefaultWidths ? `width:${DEFAULT_WIDTHS[field.fieldName]}` : '',
                    ariaSort: isSorted ? (this.sortAscending ? 'ascending' : 'descending') : 'none',
                    className: `slds-is-resizable slds-is-sortable${isSorted ? ' slds-is-sorted' : ''}`,
                    iconName: isSorted && !this.sortAscending ? 'utility:arrowdown' : 'utility:arrowup',
                    iconClass: isSorted ? 'sort-icon' : 'sort-icon sort-icon_hidden'
                };
            });
    }

    get tableRows() {
        const columns = this.columns;
        return this.meetings
            .filter(meeting => this.matchesFilters(meeting, columns))
            .map(meeting => ({
                key: meeting.recordId,
                cells: columns.map(column => ({
                    key: column.fieldName,
                    isSubject: column.type === 'subject',
                    isDateTime: column.type === 'datetime',
                    value: meeting[column.fieldName],
                    recordId: meeting.recordId,
                    dateTimeZone: meeting.dateTimeZone
                }))
            }));
    }

    matchesFilters(meeting, columns) {
        return columns.every(column => {
            const filterValue = this.filters[column.fieldName];
            if (!filterValue) {
                return true;
            }
            const value = meeting[column.fieldName];
            if (column.type === 'datetime') {
                return !!value && this.toLocalDate(value, meeting.dateTimeZone) === filterValue;
            }
            return String(value || '').toLowerCase().includes(filterValue.toLowerCase());
        });
    }

    // yyyy-mm-dd of a date-time in the user's Salesforce time zone (UTC for all-day events)
    toLocalDate(value, timeZone) {
        return new Intl.DateTimeFormat('en-CA', {
            timeZone: timeZone || USER_TIME_ZONE, year: 'numeric', month: '2-digit', day: '2-digit'
        }).format(new Date(value));
    }

    get hasRows() {
        return this.tableRows.length > 0;
    }

    get columnCount() {
        return this.visibleFields.length;
    }

    get emptyMessage() {
        return this.errorMessage || 'No data returned';
    }

    /* ---------- header icons ---------- */

    get isExpanded() {
        return !this.isCollapsed;
    }

    get collapseIcon() {
        return this.isCollapsed ? 'utility:chevronright' : 'utility:chevrondown';
    }

    get collapseLabel() {
        return this.isCollapsed ? 'Expand' : 'Collapse';
    }

    get filterButtonVariant() {
        return this.showFilters ? 'brand' : 'border-filled';
    }

    handleToggleCollapse() {
        this.isCollapsed = !this.isCollapsed;
    }

    handleToggleFilters() {
        this.showFilters = !this.showFilters;
    }

    handleFilterChange(event) {
        this.filters = { ...this.filters, [event.target.dataset.field]: event.target.value };
    }

    handleOpenSdg() {
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: { recordId: this.sdgRecordId, objectApiName: 'navpeII__SDG__c', actionName: 'view' }
        });
    }

    handleReload() {
        this.isLoading = true;
        refreshApex(this.wiredResult).finally(() => {
            this.isLoading = false;
        });
    }

    handleSort(event) {
        event.preventDefault();
        const fieldName = event.currentTarget.dataset.field;
        this.sortAscending = this.sortField === fieldName ? !this.sortAscending : true;
        this.sortField = fieldName;
        const direction = this.sortAscending ? 1 : -1;
        this.meetings = [...this.meetings].sort((a, b) =>
            direction * String(a[fieldName] || '').localeCompare(String(b[fieldName] || ''))
        );
    }

    /* ---------- Manage fields ---------- */

    get fieldOptions() {
        return FIELDS.map(field => ({ label: field.label, value: field.fieldName }));
    }

    handleOpenManageFields() {
        this.draftFields = [...this.visibleFields];
        this.isManageFieldsOpen = true;
    }

    handleDraftFieldsChange(event) {
        this.draftFields = event.detail.value;
    }

    handleCloseManageFields() {
        this.isManageFieldsOpen = false;
    }

    handleSaveManageFields() {
        if (!this.draftFields.length) {
            return;
        }
        this.visibleFields = [...this.draftFields];
        const filters = {};
        this.visibleFields.forEach(fieldName => {
            if (this.filters[fieldName]) {
                filters[fieldName] = this.filters[fieldName];
            }
        });
        this.filters = filters;
        this.saveVisibleFields();
        this.isManageFieldsOpen = false;
        this.dispatchEvent(new ShowToastEvent({ variant: 'success', message: 'Fields were saved.' }));
    }

    loadVisibleFields() {
        try {
            const stored = JSON.parse(window.localStorage.getItem(FIELDS_STORAGE_KEY));
            const known = Array.isArray(stored) ? stored.filter(name => FIELDS.some(field => field.fieldName === name)) : [];
            return known.length ? known : DEFAULT_FIELDS;
        } catch (e) {
            return DEFAULT_FIELDS;
        }
    }

    saveVisibleFields() {
        try {
            window.localStorage.setItem(FIELDS_STORAGE_KEY, JSON.stringify(this.visibleFields));
        } catch (e) {
            // storage blocked - the choice still applies until the page is reloaded
        }
    }

    /* ---------- meeting pop-up ---------- */

    handleOpenMeeting(event) {
        event.preventDefault();
        const recordId = event.currentTarget.dataset.id;
        this.selectedMeeting = this.meetings.find(meeting => meeting.recordId === recordId);
        this.loadMeetingNotes(recordId);
    }

    // Viewer shows the saved notes formatted (v2 item 10); without formatted notes it shows the
    // plain Description as before. Loaded fresh, so notes saved with Edit Note show at once.
    loadMeetingNotes(recordId) {
        getInteractionNote({ eventId: recordId, subject: null, activityDate: null })
            .then(saved => {
                if (!saved || !this.selectedMeeting || this.selectedMeeting.recordId !== recordId) {
                    return;
                }
                const description = saved.plainNotes || '';
                this.selectedMeeting = {
                    ...this.selectedMeeting,
                    richNotes: saved.richNotes,
                    hasRichNotes: !!saved.richNotes,
                    description,
                    hasDescription: !saved.richNotes && !!description
                };
            })
            .catch(() => {
                // keep showing the Description from the grid data
            });
    }

    handleCloseMeeting() {
        this.selectedMeeting = undefined;
    }

    handleModalKeyDown(event) {
        if (event.key === 'Escape') {
            this.handleCloseMeeting();
            this.handleCloseManageFields();
        }
    }

    handleEditNote() {
        const meeting = this.selectedMeeting;
        this.selectedMeeting = undefined;
        this.template.querySelector('c-add-Note-Meeting-Call-Email-Home-Notification-Pop').openModalMeetingNote({
            recordId: meeting.recordId,
            subject: meeting.subject,
            contactName: meeting.name,
            activityDate: meeting.activityDate
        });
    }

    handleOpenRecord(event) {
        event.preventDefault();
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: { recordId: event.currentTarget.dataset.id, actionName: 'view' }
        });
    }
}