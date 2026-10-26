import { api, LightningElement, track, wire } from 'lwc';
import OWNER_NAME from '@salesforce/schema/Contact.Owner.Name';
import { getRecord, getFieldValue }  from 'lightning/uiRecordApi';
const fields = [OWNER_NAME];

export default class NewContactPopup extends LightningElement {
    @api  recordId;
    @track isModalOpen = false;
    @api
    openModal() {
        // to open modal set isModalOpen tarck value as true
        this.isModalOpen = true;
    }
    closeModal() {
        // to close modal set isModalOpen tarck value as false
        this.isModalOpen = false;
    }
    @wire(getRecord, { recordId: '$recordId', fields})
    Contact;
    get ownerName() {
        return getFieldValue(this.Contact.data, OWNER_NAME);
    }

    get options() {
        return [
            { label: 'New', value: 'new' },
            { label: 'In Progress', value: 'inProgress' },
            { label: 'Finished', value: 'finished' },
        ];
    }

    handleChange(event) {
        this.value = event.detail.value;
    }

    _selected = [];

    get option() {
        return [
            { label: 'Agriculture', value: 'en' },
            { label: 'Apparel', value: 'de' },
            { label: 'Banking', value: 'es' },
            { label: 'BioTechnology', value: 'fr' },
        ];
    }

    get selected() {
        return this._selected.length ? this._selected : 'none';
    }

    handleChanged(e) {
        this._selected = e.detail.value;
    }

}