import { LightningElement, api } from 'lwc';

export default class DescriptionThemeHF extends LightningElement {
    @api recordId;
    
    actionRequired = true;
    expand = false;
    showless = false;

    connectedCallback() {
        if(this.recordId == 'a0p8c00000C01yMAAR' || this.recordId == 'a0p8c00000C01yIAAR' || this.recordId == 'a0p8c00000C01yHAAR') {
            this.descriptionText = 'Energy space is seeing huge transformational changes with new technologies, market entrances, changes in regulation, and geopolitical winds.\n\nThis place is to centralize our business development efforts, find investors, and track experts.'
            this.teamName = 'Christine Wilkinson, Robert Lozano, Lauren Murphy'
        } 

        else if(this.recordId == 'a0p8c00000C000GAAR') {
            this.descriptionText = 'Energy space is seeing huge transformational changes with new technologies, market entrances, changes in regulation, and geopolitical winds.\n\nThis place is to centralize our business development efforts, find investors, and track experts.'
            this.teamName = 'Christine Wilkinson, Robert Lozano'
        }

        else if(this.recordId == 'a0p8c00000C06NOAAZ') {
            this.descriptionText = 'This theme can be used to manage your top relationships. All the communication with the most important salespeople will be available here'
            this.teamName = 'Christine Wilkinson, Robert Lozano, Lauren Murphy, Eric Davison'
        } 

        else if(this.recordId == 'a0p8c00000Bd6TtAAJ') {
            this.descriptionText = 'This theme was created for us to have a single view of all the AAA credit products and all the parties involved in them'
            this.teamName = 'Eric Davidson, Timothy Strange, Lauren Walker'
        } 
        
    }
  
    renderedCallback(){
        if(this.actionRequired){
            let liContentLength = this.template.querySelector('.desc_li_theme').innerHTML;
            
            let li_length = liContentLength.length;
            console.log("liContentLength",li_length);
            this.actionRequired = false;
            if(li_length < 326){
                console.log("16")
                this.expand = false;
                this.showless = false;
            }else{
                console.log("20")
                this.expand = true;
                this.showless = false;
                
            }
        }
       
    }
    showmoretext(){
        let popModal = this.template.querySelector('.desc_li_theme');
        if(popModal.classList.contains('description_li')){
            popModal.classList.remove("description_li")
            this.expand = false;
            this.showless = true;
            console.log("con1")
        }else{
            popModal.classList.add("description_li")
            this.expand = false;
            this.showless = true;
            console.log("con2")
        }
    } 
    showlesstext(){
        let popModal = this.template.querySelector('.desc_li_theme');
        if(popModal.classList.contains('description_li')){
            popModal.classList.remove("description_li")
            this.expand = true;
            this.showless = false;
            console.log("con1")
        }else{
            popModal.classList.add("description_li")
            this.expand = false;
            this.showless = true;
            console.log("con2")
        }
    } 
   
      
}