({
    //Method to close all models
    closeModel: function (component, event, helper) {
        // for Hide/Close Model,set the "isOpen" attribute to "False"  
        component.set("v.showDeleteTask", false);
        window.history.back();
    },
    //Delete record on click of delete button
    deleteRecord: function (component, event, helper) {
        var recordId = component.get("v.recordId");
        var deleteAction = component.get("c.deleteRecordFromCtrl");
        deleteAction.setParams({
            "recordId": recordId
        });
        deleteAction.setCallback(this, function (response) {
            var objectType = component.get("v.objectType");
            var state = response.getState();
            if (state === "SUCCESS") {

                component.set("v.showDeleteTask", false);
                helper.showToast(objectType + " was deleted.", "", "success", "");
                location.href = component.get("v.url");
            } else {
                component.set("v.showDeleteTask", false);
                window.history.back();
            }
        });

        $A.enqueueAction(deleteAction);
    }
})