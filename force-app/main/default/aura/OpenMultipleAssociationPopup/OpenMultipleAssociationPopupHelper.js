({
    handleApplicationEvent: function (component, event) {
        let device = $A.get("$Browser.formFactor");
        let isPhone = $A.get("$Browser.isPhone");
        let isPhoneDevice = isPhone && device == 'PHONE';
        component.set("v.isPhoneDevice", isPhoneDevice);
        var pageUrl = window.location.href;
        let openCmp = 'c:MultipleAssociationPopup';
        /*Added by shashank for Event/Task Associations*/
        if (event.getParam("activityType") == 'Task') {
            openCmp = 'c:MultipleAssociationPopup';
        } else if (event.getParam("activityType") == 'Event') {
            openCmp = 'c:MultipleAssociationEventPopup';
        }
        if (pageUrl && (pageUrl.includes(component.get("v.recordId")) || pageUrl.includes('Task/home'))) {

            //Get the event attribute
            var actName = event.getParam("actName");
            var parentRecordId = event.getParam("parentRecordId");
            var parentObjectName = event.getParam("parentObjectName");
            let saveType = event.getParam("saveType");
            var actionInfo = component.get("c.getRecordType");
            actionInfo.setParams({
                "actionName": actName,
                "targtObjNme": parentObjectName
            });
            actionInfo.setCallback(this, function (response) {

                var state = response.getState();
                var responseVal = response.getReturnValue();
                if (saveType === "insert") {
                    let compParams = {
                        "recordId": parentRecordId,
                        "saveType": "insert",
                        "label": "Task",
                        "recordTypeId": responseVal.recordType,
                        "actName": actName,
                        "parentObjectName": parentObjectName,
                        "showEditError": response.targetObjectPermsn  // Bug Fixed:00028141 by Anirudh Raturi in AA v3.0 on 13-02-2021
                    };
                    if (!component.get("v.isPhoneDevice")) {
                        $A.createComponent(openCmp,
                            compParams,
                            function (msgBox) {
                                if (component.isValid()) {
                                    var targetCmp = component.find('MultipleAssociationModal');
                                    var body = targetCmp.get("v.body");
                                    body.push(msgBox);
                                    targetCmp.set("v.body", body);
                                }
                            }
                        );
                    } else {
                        var evt = $A.get("e.force:navigateToComponent");
                        evt.setParams({
                            componentDef: openCmp,
                            componentAttributes: compParams
                        });
                        evt.fire();
                    }

                }
                else if (actName.includes("_")) {
                    let compParams = {
                        "label": responseVal.label,
                        "recordTypeId": responseVal.recordType,
                        "actName": actName,
                        "parentRecordId": parentRecordId,
                        "parentObjectName": parentObjectName
                    };
                    if (!component.get("v.isPhoneDevice")) {
                        $A.createComponent(openCmp,
                            compParams,
                            function (msgBox) {
                                if (component.isValid()) {
                                    var targetCmp = component.find('MultipleAssociationModal');
                                    var body = targetCmp.get("v.body");
                                    body.push(msgBox);
                                    targetCmp.set("v.body", body);
                                }
                            }
                        );
                    } else {
                        var evt = $A.get("e.force:navigateToComponent");
                        evt.setParams({
                            componentDef: openCmp,
                            componentAttributes: compParams
                        });
                        evt.fire();
                    }
                }
                else {
                    var tempUrl = window.location.href;
                    var url = tempUrl.split("?")[0];
                    var mainUrl = url + "?&c__recordtypeid=" + responseVal.recordType + "&c__sobject=" + responseVal.targetObject + "&c__actionName=" + actName + "&c__parentRecordId=" + component.get("v.recordId");
                    if (!component.get("v.isPhoneDevice")) {
                        window.open(mainUrl, "_blank");
                    } else {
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
                                if (component.get("v.recordId").startsWith("003")) {
                                    myObj["WhoId"] = component.get("v.recordId");
                                }
                                else {
                                    myObj["WhatId"] = component.get("v.recordId");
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
                                if (responseVal.targetObject != '' && responseVal.recordType != undefined && responseVal.recordType != '') {
                                    // AA v2.4 Summer'19 Fix
                                    if (responseVal.recordType == "012000000000000AAA")
                                        responseVal.recordType = null;
                                    var createRecordEvent = $A.get("e.force:createRecord");
                                    createRecordEvent.setParams({
                                        "entityApiName": responseVal.targetObject,
                                        "defaultFieldValues": myObj,
                                        "recordTypeId": responseVal.recordType
                                    });
                                    createRecordEvent.fire();
                                }
                            }
                        });
                        $A.enqueueAction(action);
                    }
                }
            });
            $A.enqueueAction(actionInfo);

        }
    }
})