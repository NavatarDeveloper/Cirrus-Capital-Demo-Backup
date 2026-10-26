import { LightningElement } from 'lwc';
import { NavigationMixin } from 'lightning/navigation';

export default class NavatarSearch extends  NavigationMixin(LightningElement) {
 

    combo = false;
    showcombo(){
        this.combo = true;
    }
        
   
    // connectedCallback(){	
    //     let parentThis = this;	
    //     this.template.addEventListener('click',function(e){              	
    //             console.log(parentThis.combo)	
    //             if(!e.target.closest(".mycombo") && parentThis.combo ){	
    //                 parentThis.combo = false;	
    //             }          	
    //         });   	
    // }
    
   

    handleNavigate(event) {
        let checkClickBtn;
        checkClickBtn = event.currentTarget.dataset.boolcheck;
        var compDefinition = {
            componentDef: "c:global_searchCLP",
            attributes: {
                propertyValue: "500",
                advanceSearch: checkClickBtn
            }
        };
    
        var encodedCompDef = btoa(JSON.stringify(compDefinition));
        this[NavigationMixin.Navigate]({
            type: 'standard__webPage',
            attributes: {
                url: '/one/one.app#' + encodedCompDef
            }
        });
    }
   

    value = 'System Wide';

    get options() {
        return [
            { label: 'System Wide', value: 'System Wide' },
            { label: 'Current Record', value: 'Current Record' },
            
        ];
    }
    handleChange(event) {
        this.value = event.detail.value;
    }

    
   
}