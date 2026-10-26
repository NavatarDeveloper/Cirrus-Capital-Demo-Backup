({
    addNewRecordToTimeline : function(component, event, helper) {
        var activityId = event.getParam("newActivityId");
        var relatedAssociationsId = event.getParam("relatedAssociations");
        var childComponent = component.find("timelineComponent");
        
        childComponent.addNewActivityMethod(activityId,relatedAssociationsId);
    },
    addEditRecordToTimeline: function(component, event, helper) {
        var activityId = event.getParam("editedActivityId");
        var childComponent = component.find("timelineComponent");
        childComponent.addEditActivityMethod(activityId);
    }
})