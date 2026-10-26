({
    fireEvent: function (component, helper, opType) {
        component.set("v.showFilters", false);
        var appEvent = $A.get("e.c:AT_Communicator");
        let obj = {
            "category": "AT_Filter",
            "opType": opType
        }
        if (opType != 'Cancel' && opType != 'Reset') {
            Object.assign(obj, {
                "ownerFilter": component.get("v.ownerFilter"),
                "dateRangeFilter": component.get("v.dateRangeFilter"),
                "typeFilterList": component.get("v.typeFilterList"),
                "typesToFilter": component.get("v.typesToFilter"),
            })
        }
        appEvent.setParams(obj);
        appEvent.fire();
        window.history.back();  
    }
})