({
    doInit: function (component) {
        var recId = component.get("v.recordId");
        let device = $A.get("$Browser.formFactor");
        let isPhone = $A.get("$Browser.isPhone");
        let isPhoneDevice = isPhone && device == 'PHONE';
        component.set("v.isPhoneDevice", isPhoneDevice);
        var action = component.get("c.getWhatIdLst");
        action.setParams({ "taskId": recId });
        action.setCallback(this, function (response) {
            var responseValue = response.getReturnValue();
            console.log('responseValue' + JSON.stringify(responseValue));
            var whoIdslst = [];
            var whatIdslst = [];
            var lstWhatIdsandWhoIds = {};
            console.log(JSON.stringify(responseValue));
            for (var key in responseValue) {
                lstWhatIdsandWhoIds = responseValue[key];
                var splitKey = key.split('¤')
                if (splitKey[0] == 'true') {
                    component.set("v.isTaskRelation", true);
                }
                else {
                    component.set("v.isTaskRelation", false);
                }
                if (splitKey[1] != "null") {
                    component.set("v.isRecurrence", true);
                }
                else {
                    component.set("v.isRecurrence", false);
                }
                if (splitKey[2] != "null") {
                    component.set("v.isRelatedAssciationBlank", true);
                }
                else {
                    component.set("v.isRelatedAssciationBlank", false);
                }
            }
            
            for (var key in lstWhatIdsandWhoIds) {
                if (key.startsWith("003"))
                    whoIdslst.push({ value: lstWhatIdsandWhoIds[key].Name, key: key });
                else 
                    whatIdslst.push({ value: lstWhatIdsandWhoIds[key].Name, key: key });
            }
            var viewPage = document.getElementById('viewPage');
            component.set("v.lstWhatid", whatIdslst);
            component.set("v.lstWhoid", whoIdslst);
            component.set("v.pageLoad", true);
        });
        $A.enqueueAction(action);
    },
    handleAssignMultiple: function(component,event,helper){
        let recordId = component.get("v.recordId");
        let url = "/one/one.app#/home?c__assignedFromEventID="+recordId;        
       window.open(url);
       
    }
})