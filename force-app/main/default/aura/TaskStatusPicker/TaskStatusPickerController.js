({
    //Added by shashank for bug # 00029468 by shashank
    doInit: function (component) {
        component.set("v.showPopup", false);
        let statusList = component.get("v.taskStatusList");
        let optionsList = [];
        statusList.forEach(val => {
            optionsList.push({ label: val, value: val });
        });
        component.set("v.optionsList", optionsList);
        component.set("v.selectedStatus", '');
        component.set("v.showPopup", true);

    },
    closeModelAndUncheck: function (component, event, helper) {
        if (component.get("v.navigated")) {
            //Added by shashank for bug # 00029468 by shashank
            component.set("v.showPopup", false);
        } else {
            window.history.back();
        }

        var appEvent = $A.get("e.c:AT_Communicator");
        appEvent.setParams({
            "category": "Task_Revoke",
            "opType": "Cancel",
            "selectedStatus": component.get("v.selectedStatus")
        });
        appEvent.fire();
    },
    updateStatus: function (component, event, helper) {
        if (component.get("v.navigated")) {
            //Added by shashank for bug # 00029468 by shashank
            component.set("v.showPopup", false);
        } else {
            window.history.back();
        }
        var appEvent = $A.get("e.c:AT_Communicator");
        appEvent.setParams({
            "category": "Task_Revoke",
            "opType": "Save",
            "selectedStatus": component.get("v.selectedStatus")
        });
        appEvent.fire();
    }
})