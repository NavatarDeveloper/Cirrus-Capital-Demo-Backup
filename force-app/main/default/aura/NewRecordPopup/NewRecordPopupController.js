({
    doInit: function (component, event, helper) {
        var sobject = component.get("v.sobject");
        var recordtypeId = component.get("v.recordTypeId");
        var actionName = component.get("v.actionName");
        var recordId = "";
        var parentRecordId = component.get("v.parentRecordId");
        var objectType = "";
        var AssignTaskId = "";
        var AssignEventId = ""; //Added by Shashank
        //alert(window.location.href);
        var parts = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi,
            function (m, key, value) {
                if (key == 'c__sobject') {
                    sobject = value;
                }
                if (key == 'c__recordtypeid') {
                    recordtypeId = value;
                }
                if (key == 'c__actionName') {
                    actionName = value;
                    component.set("v.objectName", "Task");
                }
                if (key == 'c__recordId') {
                    recordId = value;
                }
                if (key == 'c__parentRecordId') {
                    parentRecordId = value;
                }
                if (key == 'c__objectName') {
                    objectType = value;
                    if (objectType) {
                        component.set("v.objectName", decodeURIComponent(objectType));
                    }
                }
                if (key == 'c__objectApi') {
                    if (value) {
                        component.set("v.objectApi", value);
                    }
                }
                if (key == 'c__assignedFromTaskID') {
                    AssignTaskId = value;
                }
                //changes for Event Associations by Shashank
                if (key == 'c__assignedFromEventID') {
                    AssignEventId = value;
                }
                //changes end  for Event Associations by Shashank
                if (key == 'c__taskObjectLabel') {
                    if (value) {
                        //objectType = decodeURIComponent(value);
                        component.set("v.objectName", decodeURIComponent(value));
                        component.set("v.objectApi", "Task");
                    }
                }
                //Changes for Event Association by Shashank
                if (key == 'c__redirectUrl') {
                    component.set("v.redirectUrl", value);
                }
            });
        /*START changes for recordtype popup*/
        if (parentRecordId) {
            component.set("v.isTaskEvent", true);
        }
        if (objectType != "" || recordId != "" || AssignTaskId == "" || AssignEventId == "") {
            helper.setRecordTypeList(component, event, helper);
        }
        /*END changes for recordtype popup*/
        else if (AssignTaskId != '' || AssignEventId != '') {
            //changes for Event Associations by Shashank
            let activityRecordId = AssignEventId != '' ? AssignEventId : AssignTaskId;
            //changes end  for Event Associations by Shashank
            var recordAccess = component.get("c.checkEditAccess");
            recordAccess.setParams({
                "recordId": activityRecordId
            });
            recordAccess.setCallback(this, function (response) {
                var state = response.getState();
                if (response.getReturnValue()) {
                    component.set("v.showEditError", false);
                    //changes for Event Associations by Shashank
                    if (AssignEventId != '') {
                        component.set("v.assignedFromEventID", AssignEventId);
                        component.set("v.isAssignedEvent", true);
                    } else if (AssignTaskId != '') {
                        component.set("v.assignedFromTaskID", AssignTaskId);
                        component.set("v.isAssignedTask", true);
                    }
                    //changes end  for Event Associations by Shashank
                } else {
                    component.set("v.showEditError", true);
                }
            });

            $A.enqueueAction(recordAccess);
        }
    },
    setRecordTypeId: function (component, event, helper) {
        component.set("v.recordTypeId", event.currentTarget.value);
    },
    closeModel: function (component) {
        component.set("v.showRecordTypePopup", false);
    },
    openNewRecord: function (component, event, helper) {
        helper.openNewRecordHelper(component, event, helper);
        component.set("v.showRecordTypePopup", false);
    },
    closeEditError: function (component, event, helper) {
        window.close();
    }
})