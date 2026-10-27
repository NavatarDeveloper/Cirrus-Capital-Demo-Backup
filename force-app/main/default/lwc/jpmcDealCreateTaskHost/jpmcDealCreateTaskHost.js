import { LightningElement, api, wire } from 'lwc';
import { subscribe, unsubscribe, MessageContext } from 'lightning/messageService';
import CREATE_TASK from '@salesforce/messageChannel/JpmcDealCreateTask__c';

// JPMC demo: sits outside the tabs and opens the pre-filled Task popup when Create Task is clicked
export default class JpmcDealCreateTaskHost extends LightningElement {
    @api recordId;
    @wire(MessageContext) messageContext;
    subscription;

    connectedCallback() {
        this.subscription = subscribe(this.messageContext, CREATE_TASK, (msg) => {
            if (!msg.recordId || msg.recordId === this.recordId) {
                this.template.querySelector('c-jpmc-deal-task-popup').openModal(this.recordId);
            }
        });
    }
    disconnectedCallback() {
        unsubscribe(this.subscription);
        this.subscription = null;
    }
}
