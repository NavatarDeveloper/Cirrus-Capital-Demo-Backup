import { LightningElement } from 'lwc';

export default class Carosel extends LightningElement {

    connectedCallback(event){
        //alert("This is loading testing")
        var boxes = this.template.querySelectorAll("box");
        alert(boxes.length)
    }
    
}