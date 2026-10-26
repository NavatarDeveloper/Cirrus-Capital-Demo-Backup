({
	doInit: function (component, event, helper) {
        var pageReference = {
            type: 'standard__objectPage',
            attributes: {
                objectApiName: 'Task',
                actionName: 'new'
            },
            state: {
                c__redirectId: component.get("v.recordId"),
                c__actName : 'new',
                c__objectName : "Task",
                c__isRedirectToRecord : true,
                c__actName : 'NewTask',
                c__parentRecordId : component.get("v.recordId"),
                c__parentObjectName : component.get("v.sObjectName"),
                c__isUtilityBar:true
            }
        };
        var navService = component.find("navService");
        navService.navigate(pageReference);
    },
})