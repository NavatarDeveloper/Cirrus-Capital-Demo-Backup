import { LightningElement, api } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class NewTeamMember extends NavigationMixin(LightningElement) {

    isModalPopup = false 
    engergyTheme=true;
    repTheme=false;
    @api recordId;

    @api openModalPopup(){
        this.isModalPopup = true;
    }

    closeModal(){
        this.isModalPopup = false;
    }

    value = 'new';

    get options() {
        return [
            { label: '--None--', value: 'new' },
            { label: 'Analyst', value: 'analyst' },
            { label: 'Partner', value: 'partner' },
            { label: 'Business Executive', value: 'businessExecutive' },
            { label: 'VP', value: 'vp' },
        ];
    }

    connectedCallback(){
        if(this.recordId=='a0p8c00000C000GAAR'){
            this.engergyTheme=false;
            this.repTheme=true;
        }
       
    }

    onRedirectPage(){
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: 'a0p8c00000B7CcYAAV',
                actionName: 'view'
            }
        });
    }

    onRedirectPage1(){
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: 'a0p8c00000C01yHAAR',
                actionName: 'view'
            }
        });
    }
    
}