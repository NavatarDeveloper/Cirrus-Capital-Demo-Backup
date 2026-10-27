import { LightningElement, api, wire } from 'lwc';
import { getRecord, getFieldValue } from 'lightning/uiRecordApi';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
import STAGE_FIELD from '@salesforce/schema/navpeII__Pipeline__c.navpeII__Stage__c';
import { DEAL_ID } from 'c/jpmcProjectScreensData';

// JPMC demo: moving Project Screens to Approved shows the Fund Onboarding toast (record is not created)
export default class JpmcDealApprovalToast extends LightningElement {
    @api recordId;
    stage;

    @wire(getRecord, { recordId: '$recordId', fields: [STAGE_FIELD] })
    wiredDeal({ data }) {
        if (!data) return;
        const stage = getFieldValue(data, STAGE_FIELD);
        // first load only records the stage; toast on a later change to Approved
        if (this.stage !== undefined && stage !== this.stage && stage === 'Approved' && this.isProjectScreens) {
            // eslint-disable-next-line @lwc/lwc/no-async-operation
            setTimeout(() => {
                this.dispatchEvent(new ShowToastEvent({
                    title: 'Fund Onboarding "Citadel – Tactical Trading Fund Onboarding" was created.',
                    variant: 'success'
                }));
            }, 1800);
        }
        this.stage = stage;
    }

    get isProjectScreens() {
        return (this.recordId || '').substring(0, 15) === DEAL_ID.substring(0, 15);
    }
}
