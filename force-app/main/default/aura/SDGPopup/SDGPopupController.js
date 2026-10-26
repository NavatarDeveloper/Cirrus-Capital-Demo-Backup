({
    //Initializes the modal data
    doInit: function (component, event, helper) {
        try {
            if(component.get("v.touchpointQuery") && 
               component.get("v.touchpointQuery")!='' &&
               component.get("v.selectedRecordId") &&
               component.get("v.selectedRecordId")!=''){
                helper.getTouchpoint(component,event,helper);
            }else{
                helper.initProcess(component,event,helper);
            }
        } catch (err) {
            console.log(err.message)
        }
    },
    //Closes the modal window
    closeModel: function (component, event, helper) {
        component.set("v.showModal", false);
    }
})