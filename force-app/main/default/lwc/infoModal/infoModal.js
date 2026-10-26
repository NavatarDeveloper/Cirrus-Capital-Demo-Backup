import { LightningElement, api } from 'lwc';

export default class InfoModal extends LightningElement {
    @api modalTitle;
    @api modalmessage;
    isModalOpen = true;
    closeModal() {
        this.isModalOpen = false;
        const selectedEvent = new CustomEvent("modalclose", {
            detail: true
        });
        this.dispatchEvent(selectedEvent);

    }
}