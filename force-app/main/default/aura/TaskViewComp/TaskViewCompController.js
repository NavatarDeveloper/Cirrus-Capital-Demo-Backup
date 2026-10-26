({
    doInit: function (component, helper) {
        var recId = component.get("v.recordId");
        let device = $A.get("$Browser.formFactor");
        let isPhone = $A.get("$Browser.isPhone");
        let isPhoneDevice = isPhone && device == 'PHONE';
        component.set("v.isPhoneDevice", isPhoneDevice);
        var action = component.get("c.getWhatIdLst");
        action.setParams({ "taskId": recId });
        action.setCallback(this, function (response) {
            var responseValue = response.getReturnValue();
            var whoIdslst = [];
            var whatIdslst = [];
            var lstWhatIdsandWhoIds = {};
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
    handleAssignMultiple: function (component, event, helper) {
        let recordId = component.get("v.recordId");
        let url = "/lightning/page/home?c__assignedFromTaskID=" + recordId;
        if (!component.get("v.isPhoneDevice")) {
            window.open(url, "_blank");
        } else {
            var updateEvent = $A.get("e.c:vfNavigation");
            url = "/lightning/cmp/c__MultipleAssociationPopup?c__assignTaskId=" + recordId + "&c__redirectUrl=/" + recordId;
            updateEvent.setParams({ "redirectUrl": url });
            updateEvent.fire();
        }

    },
    handleNaviagteTo: function (component, event) {
        let url = event.target.dataset.url;
        var urlEvent = $A.get("e.force:navigateToURL");
        if (urlEvent) {
            urlEvent.setParams({
                "url": url
            });
            urlEvent.fire();
        } else {
            var updateEvent = $A.get("e.c:vfNavigation");
            updateEvent.setParams({ "redirectUrl": url });
            updateEvent.fire();
        }
    },
})