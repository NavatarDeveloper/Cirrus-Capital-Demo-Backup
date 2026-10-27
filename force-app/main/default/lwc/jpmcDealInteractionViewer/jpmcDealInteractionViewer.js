import { LightningElement, api } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import standardClpDoc from '@salesforce/resourceUrl/standardClpDoc';

// Interactions whose notification was deleted (kept for the session, as the HTML)
const DELETED_NOTIFICATIONS = new Set();

export default class JpmcDealInteractionViewer extends LightningElement {
    isModalOpen = false;
    filesDisplay = false;
    slides = [];
    index = 0;
    mode = 'card';
    deletedCount = 0;

    /* slides: from c/jpmcProjectScreensData.slides(); mode: 'card' (cards) or 'viewall' (View All rows) */
    @api
    openModal(slides, index, mode) {
        this.slides = slides || [];
        this.index = Math.min(Math.max(Number(index) || 0, 0), Math.max(this.slides.length - 1, 0));
        this.mode = mode || 'card';
        this.filesDisplay = false;
        this.isModalOpen = this.slides.length > 0;
    }

    get slide() {
        return this.slides[this.index] || {};
    }
    get modalClass() {
        return 'slds-modal slds-fade-in-open ' + (this.mode === 'viewall' ? 'slds-modal_medium' : 'slds-modal_small');
    }
    get userLabel() {
        return this.mode === 'viewall' ? 'Assigned To' : 'User';
    }
    get hasMany() {
        return this.slides.length > 1;
    }
    get isFirst() {
        return this.index === 0;
    }
    get isLast() {
        return this.index >= this.slides.length - 1;
    }
    get isNotificationDeleted() {
        // reading deletedCount re-renders after a delete (the Set itself is not reactive)
        return this.deletedCount >= 0 && DELETED_NOTIFICATIONS.has(this.slide.heading);
    }
    get deleteNotificationLabel() {
        return this.isNotificationDeleted ? 'Notification Deleted' : 'Delete Notification';
    }

    prevSlide() {
        if (!this.isFirst) {
            this.index--;
        }
    }
    nextSlide() {
        if (!this.isLast) {
            this.index++;
        }
    }
    toggleFiles() {
        this.filesDisplay = !this.filesDisplay;
    }
    openFile() {
        window.open(window.location.origin + standardClpDoc, '_blank');
    }

    handleDeleteNotification() {
        DELETED_NOTIFICATIONS.add(this.slide.heading);
        this.deletedCount++;
        this.dispatchEvent(new ShowToastEvent({ title: 'Notification was deleted.', variant: 'success' }));
    }

    handleEdit() {
        const detail = { mode: this.mode, slide: this.slide };
        this.closeModal();
        this.dispatchEvent(new CustomEvent('edit', { detail }));
    }

    closeModal() {
        this.isModalOpen = false;
    }
}
