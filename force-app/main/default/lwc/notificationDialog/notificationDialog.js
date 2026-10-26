import {LightningElement, api} from 'lwc';
import { NavigationMixin } from 'lightning/navigation';//Added by Lakshya on 2021-12-21 to resolve 00030364
//Added NavigationMixin by Lakshya on 2021-12-21 to resolve 00030364
export default class ConfirmationDialog extends NavigationMixin(LightningElement) {
    @api visible = false; //used to hide/show dialog
    @api title = ''; //modal title
    @api name; //reference name of the component
    @api message = ''; //modal message
    @api confirmLabel = ''; //confirm button label
    @api cancelLabel = ''; //cancel button label
    @api originalMessage; //any event/message/detail to be published back to the parent component
    @api checkCancel = false; //To show No button in the dialog
    @api recId = null; //Stores record ID; Added by Lakshya on 2021-12-21 to resolve 00030364
    //handles button clicks
    handleClick1(event){
        //Moved previous code inside if condition by Lakshya on 2021-12-21 to resolve 00030364
        if(this.recId == null){
            //creates object which will be published to the parent component
            let finalEvent = {
                originalMessage: this.originalMessage,
                status: event.target.name
            };
            //dispatch a 'click' event so the parent component can handle it
            this.dispatchEvent(new CustomEvent('modalaction', {detail: finalEvent}));
        } else {
            //Added else condition by Lakshya on 2021-12-21 to resolve 00030364
            this[NavigationMixin.Navigate]({
                type: 'standard__recordPage',
                attributes: {
                    recordId: this.recId,
                    actionName: 'view'
                },
            });
        }
    }
}