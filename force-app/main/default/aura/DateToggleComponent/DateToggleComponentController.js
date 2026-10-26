({
    switchType: function (component, event, helper) {
        var params = event.getParam('arguments');
        if (params) {
            let currentType = component.get("v.currentType");
            currentType = params.selected ? 'date' : 'datetime';
            component.set("v.currentType", currentType);
        }
    },
    //if startdate is changed then by default endDate is set to 1 hour post of selected date/time
    handledateToggle: function (component, event, helper) {
        if (component.get("v.fieldApiName") == 'StartDateTime') {
            let selValue = component.get("v.value");
            var dateToggleEvt = component.getEvent("updateStartDate");
            dateToggleEvt.setParams({ "updatedDate": selValue });
            dateToggleEvt.fire();
        }
    }
})