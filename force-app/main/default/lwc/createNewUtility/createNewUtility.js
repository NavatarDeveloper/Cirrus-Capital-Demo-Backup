import { LightningElement } from 'lwc';
export default class CreateNewUtility extends LightningElement {
    handleNoteClick(){
        const objChild = this.template.querySelector('c-account-Quick-Create');
        objChild.openModal();
    }
    
}