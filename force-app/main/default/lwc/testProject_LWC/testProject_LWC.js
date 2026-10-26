import { LightningElement } from 'lwc';

export default class Basic extends LightningElement {

    isModelTrue = false;
    isFormToggle = false;

    onButtonClick_ModelOpen(){
        this.isModelTrue = true;   
    }

    onButtonClick_ModelClose(){
        this.isModelTrue = false;   
    }

    activeSectionMessage = '';

    handleToggleSection(event) {
        this.activeSectionMessage =
            'Open section name:  ' + event.detail.openSections;
    }

    handleSetActiveSectionC() {
        const accordion = this.template.querySelector('.example-accordion');

        accordion.activeSectionName = 'C';
    }


    toggleAccordion(){
        //alert("Testing");
        this.isFormToggle = !this.isFormToggle;
        if(!this.isFormToggle){
            this.isFormToggle = false;
        }
    }

    
}