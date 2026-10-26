({
    setRecordTypeList: function (component, event, helper) {
        var recordTypeListAction = component.get("c.getRecordTypeList");
        recordTypeListAction.setParams({
            objectName: component.get("v.objectApi")
        });
        recordTypeListAction.setCallback(this, function (response) {
            var state = response.getState();
            var recordtypeNameToId = [];
            var recordTypes;
            if (state === "SUCCESS") {
                recordTypes = response.getReturnValue();
                for (var i = 0; i < recordTypes.length; i++) {
                    recordtypeNameToId.push({ name: recordTypes[i].split('¤')[0], id: recordTypes[i].split('¤')[1] });
                }
                component.set("v.recordTypeList", recordtypeNameToId);
                if (recordTypes.length > 1 && !component.get("v.isTaskEvent")) {
                    component.set("v.recordTypeId", recordTypes[0].split('¤')[1])
                    component.set("v.showRecordTypePopup", true);
                } else {
                    this.openNewRecordHelper(component, event, helper);
                }
            }
        });
        $A.enqueueAction(recordTypeListAction);

    },
    openNewRecordHelper: function (component, event, helper) {

        var sobject = component.get("v.sobject");
        var recordtypeId = '';// component.get("v.recordTypeId");
        var actionName = component.get("v.actionName");
        var recordId = "";
        var parentRecordId = component.get("v.parentRecordId");
        var objectType = "";
        var AssignTaskId = "";
        var AssignEventId = ""; // Added By shashank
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
                }
                if (key == 'c__recordId') {
                    recordId = value;
                }
                if (key == 'c__parentRecordId') {
                    parentRecordId = value;
                }
                if (key == 'c__objectApi') {
                    objectType = value;
                }
                if (key == 'c__assignedFromTaskID') {
                    AssignTaskId = value;
                }
                //changes for Event Associations by Shashank
                if (key == 'c__assignedFromEventID') {
                    AssignEventId = value;
                }
                //Changes for Event Association by Shashank
                if (key == 'c__redirectUrl') {
                    component.set("v.redirectUrl", value);
                }
                //changes End for Event Associations by Shashank
            });
        if (objectType != '') {
            var createRecordEvent = $A.get("e.force:createRecord");
            if (component.get("v.recordTypeId")) {
                createRecordEvent.setParams({
                    "entityApiName": objectType,
                    "recordTypeId": component.get("v.recordTypeId")
                });
            } else {
                createRecordEvent.setParams({
                    "entityApiName": objectType
                });
            }
            createRecordEvent.fire();
        }
        else if (AssignTaskId != '' || AssignEventId != '') {
            var recordAccess = component.get("c.checkEditAccess");
            let activityRecordId = AssignEventId != '' ? AssignEventId : AssignTaskId;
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
                    //changes End for Event Associations by Shashank
                } else {
                    component.set("v.showEditError", true);
                }
            });

            $A.enqueueAction(recordAccess);
        }
        else if (recordId != "") {
            var action = component.get("c.getDefaultValuesforCft");
            action.setParams({
                "recordId": recordId
            });
            action.setCallback(this, function (response) {
                if (response.getState() == "SUCCESS") {
                    var allValues = response.getReturnValue();
                    var myObj = JSON.parse(allValues);
                    for (var key in myObj) {
                        if (myObj[key] == "true") {
                            myObj[key] = true;
                        }
                        else if (myObj[key].indexOf("+0") > -1) {
                            var isoDate = new Date(myObj[key]).toISOString();
                            myObj[key] = isoDate;
                        }
                    }
                    if (component.get("v.recordTypeId")) {
                        var createRecordEvent = $A.get("e.force:createRecord");
                        createRecordEvent.setParams({
                            "entityApiName": "Task",
                            "defaultFieldValues": myObj,
                            "recordTypeId": component.get("v.recordTypeId")
                        });
                        createRecordEvent.fire();
                    }
                    else if (recordtypeId != "" && recordtypeId != undefined) {
                        // AA v2.4 Summer'19 Fix
                        if (recordtypeId == "012000000000000AAA")
                            recordtypeId = null;
                        var createRecordEvent = $A.get("e.force:createRecord");
                        createRecordEvent.setParams({
                            "entityApiName": "Task",
                            "defaultFieldValues": myObj,
                            "recordTypeId": recordtypeId
                        });
                        createRecordEvent.fire();
                    }
                }
            });
            $A.enqueueAction(action);
        }
        else {
            var action = component.get("c.getDefaultValues");
            action.setParams({
                "actionName": actionName
            });
            action.setCallback(this, function (response) {
                if (response.getState() == "SUCCESS") {
                    var allValues = response.getReturnValue();
                    var myObj = JSON.parse(allValues);
                    if (actionName == "LogACall") {
                        if (!('Status' in myObj)) {
                            myObj["Status"] = "Completed";
                        }
                        myObj["TaskSubtype"] = "Call";
                    }
                    if (parentRecordId.startsWith("003")) {
                        myObj["WhoId"] = parentRecordId;
                    }
                    else {
                        myObj["WhatId"] = parentRecordId;
                    }
                    for (var key in myObj) {
                        if (myObj[key] == "true") {
                            myObj[key] = true;
                        }
                        else if (myObj[key] == "false") {
                            myObj[key] = false;
                        }
                        else if (myObj[key].indexOf("+0") > -1) {
                            var isoDate = new Date(myObj[key]).toISOString();
                            myObj[key] = isoDate;
                        }
                    }
                    if (sobject != '' && recordId == "" && component.get("v.recordTypeId")) {
                        var createRecordEvent = $A.get("e.force:createRecord");
                        createRecordEvent.setParams({
                            "entityApiName": sobject,
                            "defaultFieldValues": myObj,
                            "recordTypeId": component.get("v.recordTypeId")
                        });
                        createRecordEvent.fire();
                        component.destroy();
                    }
                    else if (sobject != '' && recordId == "" && recordtypeId != undefined && recordtypeId != '') {
                        // AA v2.4 Summer'19 Fix
                        if (recordtypeId == "012000000000000AAA")
                            recordtypeId = null;
                        var createRecordEvent = $A.get("e.force:createRecord");
                        createRecordEvent.setParams({
                            "entityApiName": sobject,
                            "defaultFieldValues": myObj,
                            "recordTypeId": recordtypeId
                        });
                        createRecordEvent.fire();
                        component.destroy();
                    }
                }
            });
            $A.enqueueAction(action);
        }
    }
})