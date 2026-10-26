import { LightningElement } from 'lwc';
import { NavigationMixin } from "lightning/navigation";

export default class OpenNavigationTabLwc extends NavigationMixin(LightningElement) {
    tabInfoList=[
        {id:'1', tab: 'Combined Pipeline', description: '', tabApiName: 'Pipeline_Backup' },
        {id:'2', tab: 'M&A Pipeline', description: '', tabApiName: 'Pipeline_M_A' },
        {id:'3', tab: 'PE Pipeline', description: '', tabApiName: 'Pipeline_PE' },
    ];

    navigate(ev){
        this[NavigationMixin.Navigate]({
            type: "standard__navItemPage",
            attributes: {
                apiName: ev.currentTarget.dataset.id,
            }
        });
    }

}