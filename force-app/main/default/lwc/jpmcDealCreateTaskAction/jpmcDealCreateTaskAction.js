import { LightningElement, api, wire } from 'lwc';
import { publish, MessageContext } from 'lightning/messageService';
import CREATE_TASK from '@salesforce/messageChannel/JpmcDealCreateTask__c';

// JPMC demo: headless "Create Task" action; jpmcDealCreateTaskHost on the page opens the Task popup
export default class JpmcDealCreateTaskAction extends LightningElement {
    @api recordId;
    @wire(MessageContext) messageContext;

    @api invoke() {
        publish(this.messageContext, CREATE_TASK, { recordId: this.recordId });
    }
}
