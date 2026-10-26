import { LightningElement, track, api, wire } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';
export default class AddRecordToTheme extends NavigationMixin(LightningElement) {
    @track isModalOpen = false;
    headerText='';
   
    @api recordId;

    isAllThemePages = true;
    isESGEnergyPage = false;
    recId;
    @api openModal(id,cls) {
        this.recordId = id;
        //alert("this" + this.recordId)
        
         // to open modal set isModalOpen tarck value as true
        this.isModalOpen = true;
        this.compThemeCls = cls;
        //alert(this.compThemeCls);
        if(this.recordId=='a0p8c000007sgM2AAI' || this.recordId=='a0p8c00000Bd96UAAR' || this.recordId=='a0p8c00000Bd96VAAR'){
            this.isAllThemePages = true;            
            if(this.compThemeCls=='clsCompClass'){
                this.isESGEnergyPage = true;
                this.isAllThemePages = false;
            }
            else{
                this.isESGEnergyPage = false;
                this.isAllThemePages = true;
            }
        }

        

        
        
        // setTimeout(() => {
        //     let sectmodal = this.template.querySelector(".slds-modal");
        //     let bodyClose = sectmodal.closest('body');
        //     bodyClose.style.overflow = "hidden";
        //     console.log(bodyClose,'bodyClose');
        // }, 200);
     }
     closeModal() {
        
         // to close modal set isModalOpen tarck value as false
        //this.isModalOpen = false;
            // let sectmodal = this.template.querySelector(".slds-modal");
            // let bodyClose = sectmodal.closest('body');
            // bodyClose.style.overflow = "auto";
            // console.log(bodyClose,'bodyClose');  
        
            this.isModalOpen = false;
            
     }



     handleAddToTheme(){  
        
        this.recId = (this.recordId == 'a0p8c000007sgM2AAI') ? 'a0p8c000007rmmsAAA' : (this.recordId == 'a0p8c00000Bd96UAAR' || this.recordId=='a0p8c00000Bd96VAAR') ? 'a0p8c00000Bd96eAAB' : '';

        
        this[NavigationMixin.Navigate]({
            type: 'standard__recordPage',
            attributes: {
                recordId: this.recId,
                actionName: 'view',
                nvtrKaPage: true,
               
            },
            state: {
                c__nvtrKaPage: true,
            }
        });

        
     }

     value = 'Firm';

    get options() {
        return [
            { label: 'Firm', value: 'Firm' },
            { label: 'Contact', value: 'Contact' },
            { label: 'Deal', value: 'Deal' },
            { label: 'Fundraising', value: 'Fundraising' },
            { label: 'Fund', value: 'Fund' },
            { label: 'Theme', value: 'Theme'},
            { label: 'Clip', value: 'Clip'}
        ];
    }
    handleChange(event) {
        this.value = event.detail.value;
    }
   
    handleRedirect(event){
        // this[NavigationMixin.Navigate]({
        //     type: 'standard__navItemPage',
        //     attributes: {
        //         apiName: 'Power_Search',
        //     },
        //     state: {c__counter:'false'}
        // });
        let mainSearchfromTheme;
        mainSearchfromTheme = event.currentTarget.dataset.boolcheck;
        var compDefinition = {
            componentDef: "c:global_search",
            attributes: {
                propertyValue: "300",
                advanceSearch: mainSearchfromTheme
            }
        };

        var encodedCompDef = btoa(JSON.stringify(compDefinition));
        this[NavigationMixin.GenerateUrl]({
            type: 'standard__webPage',
            attributes: {
                url: '/one/one.app#' + encodedCompDef
            }
        }).then(generatedUrl => {
            window.open(generatedUrl,  "_blank");
        });
        
    }
    alertmsglookup(){
        //alert("Take dropdown UI code from phase1, from customlookuplwc,check in Dev Org");
    }
    renderedCallback(){
        const style = document.createElement('style');
        style.innerText = `.hidelabel label.slds-form-element__label{
          display: none;
        }`;
        try {
           this.template.querySelector('.main-Container').appendChild(style);
       } catch (err) {
           console.log(err)
       }
    }

    
    
}