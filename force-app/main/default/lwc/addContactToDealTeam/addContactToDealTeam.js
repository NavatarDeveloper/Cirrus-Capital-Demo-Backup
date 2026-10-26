import { api, LightningElement } from 'lwc';

export default class AddContactToDealTeam extends LightningElement {
    isaddContactToDealTeam = false;
    @api
    openModal(){
        this.isaddContactToDealTeam = true;
        // setTimeout(() => {
        //     let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "hidden";
        //     console.log(bodyClose,'bodyClose');
        // }, 0); 
    }

    closeAddContactToDeal(){
        this.isaddContactToDealTeam = false;
        // let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "auto";
        //     console.log(bodyClose,'bodyClose');
    }

    value = 'role';

    get options() {
        return [
            { label: 'New', value: 'new' },
            { label: 'Role', value: 'role' },
            { label: 'Finished', value: 'finished' },
        ];
    }

}