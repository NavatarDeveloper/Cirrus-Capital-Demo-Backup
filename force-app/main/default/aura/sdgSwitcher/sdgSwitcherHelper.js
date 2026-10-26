({
    //Toggles b/n the SDGs
    showSdg : function(component,event,helper,inactiveSdgs) {
        var appEvent = $A.get("e.c:toggleSdgEvt");		//Application Event
        appEvent.setParams({
            "sdgConfiguration" :  component.get("v.activeSdgs"),
            "inActiveSdgConfiguration": inactiveSdgs
        }); 
        //console.log('appEvent -> '+JSON.stringify(appEvent));
        appEvent.fire(); 
    },
    //Displays a significant message based on the toast type at the top of the view
    showInfoToast : function(title,message,type) {
        var toastEvent = $A.get("e.force:showToast");
        toastEvent.setParams({
            title : title,
            message: message,
            duration:' 5000',
            type: type,
            mode: 'dismissible'
        });
        if(toastEvent){
            toastEvent.fire();
        }else{
            alert(message);
        }
    }
})