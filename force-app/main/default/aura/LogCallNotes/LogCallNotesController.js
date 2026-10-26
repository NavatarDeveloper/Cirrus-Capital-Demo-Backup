({
    doInit: function (component, event, helper) {
        var objectname = component.get("v.sobjectName");
        var recId = component.get("v.recordId");
        var actionName = component.get("v.actionName");

        var dismissActionPanel = $A.get("e.force:closeQuickAction");
        var appEvent = $A.get("e.c:MultipleAssociationEvent");
        appEvent.setParams({
            "actName": actionName,
            "parentRecordId": recId,
            "parentObjectName": objectname,
            "activityType": component.get("v.activityType"),
            "saveType": component.get("v.saveType")
        });
        appEvent.fire();
        setTimeout(function () { dismissActionPanel.fire(); }, 1);
    },
})