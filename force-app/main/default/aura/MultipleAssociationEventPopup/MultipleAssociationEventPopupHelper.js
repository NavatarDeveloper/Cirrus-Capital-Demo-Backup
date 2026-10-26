/*
        ** Project: 		ActivityAssociation Version 2.0
        ** Created Date:	25-April-2018
        ** Module: 			Multiple Association Popup
        ** Controller: 		MultipleAssociationPopupHelper
        ** Description:		Client side helper multiple Association Popup component and controller
        ** Developer: 		Rohit Bisht
        ** Last Modified: 	Rohit Bisht (18-May-2018)
    */
({
    doinitHelper: function (component, event, helper) {

        $A.util.removeClass(component.find("mySpinner"), "slds-hide");

        //record id is blank for new task
        var taskRecordId = '';
        //record id for edit task 
        if (component.get("v.recordId") != '') {
            taskRecordId = component.get("v.recordId");
        }
        //record id for assign multiple association task 
        else if (component.get("v.assignTaskId") != '') {
            taskRecordId = component.get("v.assignTaskId");
        }
        else if (component.get("v.recordId").startsWith("00U")) {
            taskRecordId = '';
        }

        var action = component.get("c.getTaskInfo");
        action.setParams({ "recId": taskRecordId });
        action.setCallback(this, function (response) {
            let result = response.getReturnValue();
            var taskRecord = result;
            component.set("v.taskDetail", taskRecord);
            //  console.log('taskRecord' + JSON.stringify(taskRecord));
            if (component.get("v.saveType") === "insert") {
                taskRecord.isStnTask = false;
            }

            var recordId = component.get("v.recordId");
            //new multi tagged popup case
            if (taskRecord.isStnTask == false && recordId == '' && component.get("v.assignTaskId") == '') {
                component.set("v.taskDetail", taskRecord);
                //Call getFields function to get the get the task fields on the page layout.
                helper.getFields(component, event, helper, recordId);
            }

            //multi tagged edit popup case
            else if (taskRecord.isStnTask == false && recordId != '' && component.get("v.assignTaskId") == '') {
                var tempRecordtypeId = '';
                var parts = window.location.href.replace(/[?&]+([^=&]+)=([^&]*)/gi,
                    function (m, key, value) {
                        if (key == 'recordTypeId') {
                            tempRecordtypeId = value;
                        }
                    });
                if (tempRecordtypeId != '') {
                    component.set("v.taskDetail", taskRecord);
                    component.set("v.recordTypeId", tempRecordtypeId);
                    component.set("v.changeRecordType", true);
                } else {
                    component.set("v.taskDetail", taskRecord);
                    component.set("v.recordTypeId", taskRecord.recTypeId);
                    component.set("v.recTypeName", taskRecord.recTypename);
                }
                //Call getFields function to get the get the task fields on the page layout.
                helper.getFields(component, event, helper, recordId);
            }

            //Assign Multiple Association popup case
            else if (taskRecord.isStnTask == true && component.get("v.assignTaskId") != '') {
                var assignTaskId = component.get("v.assignTaskId");
                taskRecord.isStnTask = false;
                component.set("v.taskDetail", taskRecord);
                component.set("v.recordTypeId", taskRecord.recTypeId);
                component.set("v.recTypeName", taskRecord.recTypename);
                //Call getFields function to get the get the task fields on the page layout.
                helper.getFields(component, event, helper, assignTaskId);
            }
            else if (taskRecord.isStnTask == false && component.get("v.assignTaskId") != '') {
                var assignTaskId = component.get("v.assignTaskId");
                taskRecord.isStnTask = false;
                component.set("v.taskDetail", taskRecord);
                component.set("v.recordTypeId", taskRecord.recTypeId);
                component.set("v.recTypeName", taskRecord.recTypename);
                //Call getFields function to get the get the task fields on the page layout.
                helper.getFields(component, event, helper, assignTaskId);
            }
            //standard edit popup case
            else {
                component.set("v.taskDetail", taskRecord);
                $A.util.addClass(component.find("mySpinner"), "slds-hide");
            }
            $A.util.addClass(component.find("mySpinner"), "slds-hide");

        });
        $A.enqueueAction(action);
    },

    getFields: function (component, event, helper, recId) {
        var rectypeid = component.get("v.recordTypeId");
        var taskRecordId = component.get("v.recordId");
        var currentRecordCon = '';
        var currentRecordRA = '';

        // to display parent record to be selected in lookup
        if (taskRecordId == '' && recId == '' && component.get("v.parentRecordId") != "" && component.get("v.parentObjectName") != '') {
            if (component.get("v.parentObjectName").toLowerCase() == "contact") {
                currentRecordCon = component.get("v.parentRecordId") + ',' + component.get("v.parentObjectName");
            }
            else {
                currentRecordRA = component.get("v.parentRecordId") + ',' + component.get("v.parentObjectName");
            }
        }
        component.set("v.currentRecordRA", currentRecordRA);
        var actName = component.get("v.actName");
        var action = component.get("c.getPageLayout");
        action.setParams({
            "recordTypeId": rectypeid, "recordId": recId,
            "isRecordTypeChanged": component.get("v.changeRecordType"),
            "saveType": component.get("v.saveType")
        });
        action.setCallback(this, function (response) {
            var responseState = response.getState();
            var responseValue = response.getReturnValue();
            //console.log('responseValue' + JSON.stringify(responseValue));
            if (component.get("v.saveType") === "insert") {
                let newObj = {};
                if (responseValue && responseValue.editTaskDetails) {
                    newObj.Id = responseValue.editTaskDetails.Id;
                    newObj.OwnerId = responseValue.editTaskDetails.OwnerId;
                    newObj.Subject = responseValue.editTaskDetails.Subject;
                    newObj.WhoId = responseValue.editTaskDetails.WhoId;
                    newObj.IsReminderSet = true;
                    newObj.ReminderDateTime = responseValue.currentDateTime;
                    newObj.Related_Associations__c = responseValue.editTaskDetails.Related_Associations__c;
                    newObj.Who = responseValue.editTaskDetails.Who;
                    responseValue.editTaskDetails = newObj;
                }
            }

            component.set("v.depenVSctrlMap", responseValue.depenVScntrl);
            component.set("v.fieldList", responseValue.fieldAPIList);
            if ((component.get("v.recordId") == '' && component.get("v.assignTaskId") == '') || component.get("v.changeRecordType") == true) {
				let tempRecTypeName = responseValue.recordTypeName;  // BugID-00028166, Fixed by Anirudh in AA v3.0 on 11-02-2021
                if(tempRecTypeName == "Master") {
                    tempRecTypeName = "";
                }
                else tempRecTypeName = ":" + tempRecTypeName;                
                component.set("v.recTypeName", tempRecTypeName);
            }
            component.set("v.sobjectName", responseValue.sobjectName);
            component.set("v.sharedTask", responseValue.isShareEnabled);
            component.set("v.setRelConIds", responseValue.avlblids);
            component.set("v.currentDate", responseValue.currentDate);
            component.set("v.currentDateTime", responseValue.currentDateTime);
            component.set("v.lstDates", responseValue.listdate);
            component.set("v.lstDateTime", responseValue.listdatetime);

            for (var i = 0; i < responseValue.editLayoutSections.length; i++) {
                var colSize = responseValue.editLayoutSections[i].columns;
                var className = 'oneColClass';
                if (colSize == 2 && !component.get("v.isPhone")) {
                    className = "twoColClass";
                }
                if (responseValue.editLayoutSections[i].heading != "Description Information") {
                    var skipLeftRows = 0;
                    var skipRightRows = 0;
                    var skippedLeftRows = [];
                    var skippedRightRows = [];
                    if (responseValue.editLayoutSections[i].useHeading == true) {
                        let titleClass = "slds-section__title slds-theme--shade primaryPaletteBorder test-id__section-header-container test-id__section-header-title section-header-title slds-p-horizontal--small slds-truncate testClass";
                        if (component.get("v.isPhone") && i == 0) {
                            titleClass = "slds-section__title slds-theme--shade primaryPaletteBorder test-id__section-header-container test-id__section-header-title section-header-title slds-p-horizontal--small slds-truncate testClass noBorderClass";
                        }
                        $A.createComponent(
                            "ui:outputText",
                            {
                                "label": responseValue.editLayoutSections[i].heading,
                                "class": titleClass,
                                "value": responseValue.editLayoutSections[i].heading
                            },
                            function (newCmp) {
                                if (component.isValid()) {
                                    var body = component.get("v.body");
                                    body.push(newCmp);
                                    component.set("v.body", body);
                                }
                            }
                        );
                    }
                    var lengthOfItems = responseValue.editLayoutSections[i].layoutRows.length;
                    for (var j = 0; j < lengthOfItems; j++) {
                        var layItems = responseValue.editLayoutSections[i].layoutRows[j].layoutItems;

                        for (var k = 0; k < layItems.length; k++) {
                            var layoutItem = layItems[k];
                            var isRelatedToVisible;
                            if (typeof responseValue.editTaskDetails["WhatId"] === "undefined") {
                                isRelatedToVisible = '';
                            } else {
                                isRelatedToVisible = responseValue.editTaskDetails.What.Name;
                            }

                            if ((layoutItem.layoutComponents[0] && k == 1 && ((layoutItem.layoutComponents[0].value == "WhatId" && (isRelatedToVisible == '' || (isRelatedToVisible != '' && component.get("v.assignTaskId") == '') || (isRelatedToVisible == '' && component.get("v.assignTaskId") != ''))) || layoutItem.layoutComponents[0].value == "Description" || layoutItem.layoutComponents[0].value == "IsRecurrence" || layoutItem.layoutComponents[0].value == "RecurrenceInterval" || layoutItem.layoutComponents[0].value == "RecurrenceRegeneratedType")) && skippedRightRows.indexOf(j) <= -1) {
                                if (layoutItem.layoutComponents[0] && layoutItem.layoutComponents[0].value == "Description") {
                                    component.set("v.isDescriptionFieldAvailable", true);
                                }
                                skipRightRows += 1;
                                if (skipRightRows < skipLeftRows) {
                                    lengthOfItems = lengthOfItems - skipRightRows;
                                } else {
                                    lengthOfItems = lengthOfItems - skipLeftRows;
                                }
                            }
                            if (skipRightRows > 0 && k == 1) {
                                while (this.skipfield(responseValue.editLayoutSections[i], j + skipRightRows, 1, className, component, isRelatedToVisible)) {
                                    skippedRightRows.push(j + skipRightRows);
                                    skipRightRows++;
                                    if (skipRightRows < skipLeftRows) {
                                        lengthOfItems = lengthOfItems - skipRightRows;
                                    } else {
                                        lengthOfItems = lengthOfItems - skipLeftRows;
                                    }
                                }

                                if (typeof responseValue.editLayoutSections[i].layoutRows[j + skipRightRows] != 'undefined') {
                                    layoutItem = responseValue.editLayoutSections[i].layoutRows[j + skipRightRows].layoutItems[1];
                                }

                                if (j + skipRightRows >= responseValue.editLayoutSections[i].layoutRows.length) {
                                    $A.createComponent(
                                        "span",
                                        {
                                            "class": className
                                        },
                                        function (newCmp) {
                                            if (component.isValid()) {
                                                var body = component.get("v.body");
                                                body.push(newCmp);
                                                component.set("v.body", body);
                                            }
                                        }
                                    );
                                    break;
                                }
                            }

                            if ((layoutItem.layoutComponents[0] && k == 0 && ((layoutItem.layoutComponents[0].value == "WhatId" && (isRelatedToVisible == '' || (isRelatedToVisible != '' && component.get("v.assignTaskId") == '') || (isRelatedToVisible == '' && component.get("v.assignTaskId") != ''))) || layoutItem.layoutComponents[0].value == "Description" || layoutItem.layoutComponents[0].value == "IsRecurrence" || layoutItem.layoutComponents[0].value == "RecurrenceInterval" || layoutItem.layoutComponents[0].value == "RecurrenceRegeneratedType")) && skippedLeftRows.indexOf(j) <= -1) {
                                if (layoutItem.layoutComponents[0].value == "Description") {
                                    component.set("v.isDescriptionFieldAvailable", true);
                                }
                                skipLeftRows += 1;
                                if (skipRightRows < skipLeftRows) {
                                    lengthOfItems = lengthOfItems - skipRightRows;
                                } else {
                                    lengthOfItems = lengthOfItems - skipLeftRows;
                                }
                            }

                            if (skipLeftRows > 0 && k == 0) {
                                while (this.skipfield(responseValue.editLayoutSections[i], j + skipLeftRows, 0, className, component, isRelatedToVisible)) {
                                    skippedLeftRows.push(j + skipLeftRows);
                                    skipLeftRows++;
                                    if (skipRightRows < skipLeftRows) {
                                        lengthOfItems = lengthOfItems - skipRightRows;
                                    } else {
                                        lengthOfItems = lengthOfItems - skipLeftRows;
                                    }
                                }

                                if (typeof responseValue.editLayoutSections[i].layoutRows[j + skipLeftRows] != 'undefined') {
                                    layoutItem = responseValue.editLayoutSections[i].layoutRows[j + skipLeftRows].layoutItems[0];
                                }
                                if (j + skipLeftRows >= responseValue.editLayoutSections[i].layoutRows.length) {
                                    $A.createComponent(
                                        "span",
                                        {
                                            "class": className
                                        },
                                        function (newCmp) {
                                            if (component.isValid()) {
                                                var body = component.get("v.body");
                                                body.push(newCmp);
                                                component.set("v.body", body);
                                            }
                                        }
                                    );
                                    continue;
                                }
                            }

                            var userLocale = $A.get("$Locale.userLocaleLang") + "_" + $A.get("$Locale.userLocaleCountry");
                            var dateFormatter = '';
                            if (userLocale == "en_US") {
                                dateFormatter = "M/D/YYYY";
                            }
                            else if (userLocale == "de_DE") {
                                dateFormatter = "DD.MM.YYYY";
                            }
                            else {
                                dateFormatter = "DD/MM/YYYY";
                            }

                            // for undefined spaces
                            if (!layoutItem.layoutComponents[0]) {
                                $A.createComponent(
                                    "span",
                                    {
                                        "class": className
                                    },
                                    function (newCmp) {
                                        if (component.isValid()) {
                                            var body = component.get("v.body");
                                            body.push(newCmp);
                                            component.set("v.body", body);
                                        }
                                    }
                                );
                            }

                            //for Subject component
                            else if (layoutItem.layoutComponents[0].details && layoutItem.layoutComponents[0].details.type == "combobox" && layoutItem.layoutComponents[0].value == "Subject") {
                                var tempSubjVal = '';

                                if (typeof responseValue.editTaskDetails[layoutItem.layoutComponents[0].value] === "undefined") {
                                    tempSubjVal = '';
                                } else {
                                    tempSubjVal = responseValue.editTaskDetails[layoutItem.layoutComponents[0].value];
                                }
                                var newComponents = [];
                                $A.createComponents([
                                    ["div", {
                                        "class": className + " border@" + layoutItem.layoutComponents[0].value,
                                        "id": "border@" + layoutItem.layoutComponents[0].value,
                                    }],
                                    ["c:CustomLookup",
                                        {
                                            "label": layoutItem.label,
                                            "value": tempSubjVal,
                                            "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                            "readonly": !layoutItem.editableForNew,
                                            "required": layoutItem.required,
                                            "length": layoutItem.layoutComponents[0].details.length,
                                            "objectAPIName": 'subjectCombobox',
                                            "fieldName": layoutItem.layoutComponents[0].value,
                                            "SubjectValues": responseValue.allPicklistValues.Subject,
                                            "isSubjectCombobox": true
                                        }],
                                    ["div", {
                                        "class": "customError uiInputDefaultError uiInput uiInputNumber uiInput--default uiInput--input",
                                        "id": "Error@" + layoutItem.layoutComponents[0].value,
                                        "style": "display:none"
                                    }]
                                ],
                                    function (newCmp) {
                                        if (component.isValid()) {
                                            var div = newCmp[0];
                                            newComponents.push(newCmp[1]);
                                            var innerDiv = newCmp[2];
                                            newComponents.push(innerDiv);
                                            div.set("v.body", newComponents);
                                            var body = component.get("v.body");
                                            body.push(div);
                                            component.set("v.body", body);
                                        }
                                    }
                                );
                            }

                            // for picklist
                            else if (layoutItem.layoutComponents[0] && layoutItem.layoutComponents[0].details && layoutItem.layoutComponents[0].details.type == "picklist") {
                                var picklistVal = '';
                                if (typeof responseValue.editTaskDetails[layoutItem.layoutComponents[0].value] === "undefined") {
                                    picklistVal = '';
                                } else {
                                    picklistVal = responseValue.editTaskDetails[layoutItem.layoutComponents[0].value];
                                }
                                var newComponents = [];
                                $A.createComponents([
                                    ["div", {
                                        "class": className + " border@" + layoutItem.layoutComponents[0].value,
                                        "id": "border@" + layoutItem.layoutComponents[0].value,
                                    }],
                                    ["c:DynamicPicklist",
                                        {
                                            "label": layoutItem.label,
                                            "value": picklistVal,
                                            "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                            "fieldMap": responseValue.allPicklistValues,
                                            "isdependent": layoutItem.layoutComponents[0].details.dependentPicklist,
                                            "controllingField": layoutItem.layoutComponents[0].details.dependentPicklist.controllerName,
                                            "controllerVSdependent": responseValue.allDependentPicklistValues,
                                            "fieldName": layoutItem.layoutComponents[0].value,
                                            "required": layoutItem.required,
                                            "readonly": !layoutItem.editableForNew
                                        }],
                                    ["div", {
                                        "class": "customError uiInputDefaultError uiInput uiInputNumber uiInput--default uiInput--input",
                                        "id": "Error@" + layoutItem.layoutComponents[0].value,
                                        "style": "display:none"
                                    }]
                                ],
                                    function (newCmp) {
                                        if (component.isValid()) {
                                            var div = newCmp[0];
                                            newComponents.push(newCmp[1]);
                                            var innerDiv = newCmp[2];
                                            newComponents.push(innerDiv);
                                            div.set("v.body", newComponents);
                                            var body = component.get("v.body");
                                            body.push(div);
                                            component.set("v.body", body);
                                        }
                                    }
                                );
                            }

                            //for multiselect picklist component
                            else if (layoutItem.layoutComponents[0].details && layoutItem.layoutComponents[0].details.type == "multipicklist") {
                                var mulPicklistVal = '';
                                if (typeof responseValue.editTaskDetails[layoutItem.layoutComponents[0].value] === "undefined") {
                                    mulPicklistVal = '';
                                } else {
                                    mulPicklistVal = responseValue.editTaskDetails[layoutItem.layoutComponents[0].value];
                                }
                                var newComponents = [];
                                $A.createComponents([
                                    ["div", {
                                        "class": className + " border@" + layoutItem.layoutComponents[0].value,
                                        "id": "border@" + layoutItem.layoutComponents[0].value,
                                    }],
                                    ["c:DynamicPicklist",
                                        {
                                            "label": layoutItem.label,
                                            "value": mulPicklistVal,
                                            "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                            "fieldMap": responseValue.allPicklistValues,
                                            "isdependent": layoutItem.layoutComponents[0].details.dependentPicklist,
                                            "controllingField": layoutItem.layoutComponents[0].details.dependentPicklist.controllerName,
                                            "controllerVSdependent": responseValue.allDependentPicklistValues,
                                            "fieldName": layoutItem.layoutComponents[0].value,
                                            "multipleSelect": true,
                                            "required": layoutItem.required,
                                            "readonly": !layoutItem.editableForNew,
                                        }],
                                    ["div", {
                                        "class": "customError uiInputDefaultError uiInput uiInputNumber uiInput--default uiInput--input",
                                        "id": "Error@" + layoutItem.layoutComponents[0].value,
                                        "style": "display:none"
                                    }]
                                ],
                                    function (newCmp) {
                                        if (component.isValid()) {
                                            var div = newCmp[0];
                                            newComponents.push(newCmp[1]);
                                            var innerDiv = newCmp[2];
                                            newComponents.push(innerDiv);
                                            div.set("v.body", newComponents);
                                            var body = component.get("v.body");
                                            body.push(div);
                                            component.set("v.body", body);
                                        }
                                    }
                                );
                            }

                            //for textarea
                            else if (layoutItem.layoutComponents[0].details && layoutItem.layoutComponents[0].details.type == "textarea"
                                && layoutItem.layoutComponents[0].value != "Description") {
                                var tempDesc = '';
                                if (typeof responseValue.editTaskDetails[layoutItem.layoutComponents[0].value] === "undefined") {
                                    tempDesc = '';
                                } else {
                                    tempDesc = responseValue.editTaskDetails[layoutItem.layoutComponents[0].value];
                                }
                                var newComponents = [];
                                $A.createComponents([
                                    ["div", {
                                        "class": className + " border@" + layoutItem.layoutComponents[0].value,
                                        "id": "border@" + layoutItem.layoutComponents[0].value,
                                    }],
                                    ["lightning:textarea",
                                        {
                                            "label": layoutItem.label,
                                            "value": tempDesc,
                                            "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                            "maxlength": layoutItem.layoutComponents[0].details.length,
                                            "required": layoutItem.required,
                                            "readonly": !layoutItem.editableForNew,
                                        }],
                                    ["div", {
                                        "class": "customError uiInputDefaultError uiInput uiInputNumber uiInput--default uiInput--input",
                                        "id": "Error@" + layoutItem.layoutComponents[0].value,
                                        "style": "display:none"
                                    }]
                                ],
                                    function (newCmp) {
                                        if (component.isValid()) {
                                            var div = newCmp[0];
                                            newComponents.push(newCmp[1]);
                                            var innerDiv = newCmp[2];
                                            newComponents.push(innerDiv);
                                            div.set("v.body", newComponents);
                                            var body = component.get("v.body");
                                            body.push(div);
                                            component.set("v.body", body);
                                        }
                                    }
                                );
                            }

                            //for date component
                            else if (layoutItem.layoutComponents[0].details && layoutItem.layoutComponents[0].details.type == "date") {
                                var tempDateVal = '';
                                if (typeof responseValue.editTaskDetails[layoutItem.layoutComponents[0].value] === "undefined") {
                                    tempDateVal = '';
                                } else {
                                    tempDateVal = responseValue.editTaskDetails[layoutItem.layoutComponents[0].value];
                                }
                                var newComponents = [];
                                if (layoutItem.editableForNew) {
                                    if (layoutItem.layoutComponents[0].value == "ActivityDate") {
                                        $A.createComponents([
                                            ["div", {
                                                "class": className + " border@" + layoutItem.layoutComponents[0].value,
                                                "id": "border@" + layoutItem.layoutComponents[0].value,
                                            }],
                                            ["ui:inputDate", {
                                                "label": layoutItem.label,
                                                "value": tempDateVal,
                                                "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                                "format": dateFormatter,
                                                "displayDatePicker": "true",
                                                "change": component.getReference("c.changeReminder"),
                                                "required": layoutItem.required
                                            }],
                                            ["div", {
                                                "class": "customError uiInputDefaultError uiInput uiInputNumber uiInput--default uiInput--input",
                                                "id": "Error@" + layoutItem.layoutComponents[0].value,
                                                "style": "display:none"
                                            }]
                                        ],
                                            function (newCmp) {
                                                if (component.isValid()) {
                                                    var div = newCmp[0];
                                                    newComponents.push(newCmp[1]);
                                                    var innerDiv = newCmp[2];
                                                    newComponents.push(innerDiv);
                                                    div.set("v.body", newComponents);
                                                    var body = component.get("v.body");
                                                    body.push(div);
                                                    component.set("v.body", body);
                                                }
                                            }
                                        );
                                    }
                                    else {
                                        let datecmp = ["ui:inputDate", {
                                            "label": layoutItem.label,
                                            "value": tempDateVal,
                                            "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                            "format": dateFormatter,
                                            "displayDatePicker": "true",
                                            "required": layoutItem.required
                                        }];

                                        $A.createComponents([
                                            ["div", {
                                                "class": className + " border@" + layoutItem.layoutComponents[0].value,
                                                "id": "border@" + layoutItem.layoutComponents[0].value,
                                            }],
                                            datecmp,
                                            ["div", {
                                                "class": "customError uiInputDefaultError uiInput uiInputNumber uiInput--default uiInput--input",
                                                "id": "Error@" + layoutItem.layoutComponents[0].value,
                                                "style": "display:none"
                                            }]
                                        ],
                                            function (newCmp) {
                                                if (component.isValid()) {
                                                    var div = newCmp[0];
                                                    newComponents.push(newCmp[1]);
                                                    var innerDiv = newCmp[2];
                                                    newComponents.push(innerDiv);
                                                    div.set("v.body", newComponents);
                                                    var body = component.get("v.body");
                                                    body.push(div);
                                                    component.set("v.body", body);
                                                }
                                            }
                                        );
                                    }

                                } else {
                                    let datecmp = ["ui:inputDate", {
                                        "label": layoutItem.label,
                                        "value": tempDateVal,
                                        "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                        "format": dateFormatter,
                                        "displayDatePicker": "true",
                                        "required": layoutItem.required
                                    }];
                                    $A.createComponents([
                                        ["div", {
                                            "class": className + ' removehighlighted border@' + layoutItem.layoutComponents[0].value,
                                            "id": "border@" + layoutItem.layoutComponents[0].value,
                                        }],
                                        datecmp,
                                        ["div", {
                                            "class": "customError uiInputDefaultError uiInput uiInputNumber uiInput--default uiInput--input",
                                            "id": "Error@" + layoutItem.layoutComponents[0].value,
                                            "style": "display:none"
                                        }]
                                    ],
                                        function (newCmp) {
                                            if (component.isValid()) {
                                                var div = newCmp[0];
                                                newComponents.push(newCmp[1]);
                                                var innerDiv = newCmp[2];
                                                newComponents.push(innerDiv);
                                                div.set("v.body", newComponents);
                                                var body = component.get("v.body");
                                                body.push(div);
                                                component.set("v.body", body);
                                            }
                                        }
                                    );
                                }
                            }
                            //for datetime component
                            else if (layoutItem.layoutComponents[0].details && layoutItem.layoutComponents[0].details.type == "datetime") {
                                var tempDateTimeVal = '';
                                if (typeof responseValue.editTaskDetails[layoutItem.layoutComponents[0].value] === "undefined") {
                                    tempDateTimeVal = '';
                                } else {
                                    tempDateTimeVal = responseValue.editTaskDetails[layoutItem.layoutComponents[0].value];
                                }
                                var newComponents = [];
                                let dateType;
                                if (responseValue.editTaskDetails['IsAllDayEvent'] && responseValue.editTaskDetails['IsAllDayEvent'] == true) {
                                    dateType = 'date';
                                } else {
                                    dateType = 'datetime';
                                }
                                if (layoutItem.editableForNew) {
                                    let datecmp;
                                    if (['StartDateTime', 'EndDateTime'].includes(layoutItem.layoutComponents[0].value)) {
                                        var fixedVal;
                                        var d = new Date();
                                        let seconds = parseInt(d.getSeconds());
                                        let minutes = parseInt(d.getMinutes());
                                        let hours = parseInt(d.getHours())
                                        if (minutes <= 30) {
                                            minutes = 30;
                                        } else {
                                            minutes = 0;
                                            hours += 1;
                                        }
                                        if (layoutItem.layoutComponents[0].value == 'EndDateTime') {
                                            hours += 1;
                                        }
                                        fixedVal = new Date(d.getFullYear(), d.getMonth(), d.getDate(), hours, minutes, seconds).toISOString();
                                        datecmp = ["c:DateToggleComponent", {
                                            "label": layoutItem.label,
                                            "value": tempDateTimeVal == '' ? fixedVal : tempDateTimeVal,
                                            "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                            "fieldApiName": layoutItem.layoutComponents[0].value,
                                            "format": dateFormatter,
                                            "displayDatePicker": "true",
                                            "required": layoutItem.required,
                                            "currentType": dateType
                                        }];
                                    } else {
                                        datecmp = ["ui:inputDateTime", {
                                            "label": layoutItem.label,
                                            "value": tempDateTimeVal,
                                            "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                            "format": dateFormatter,
                                            "displayDatePicker": "true",
                                            "required": layoutItem.required,
                                        }];
                                    }
                                    $A.createComponents([
                                        ["div", {
                                            "class": className + " border@" + layoutItem.layoutComponents[0].value,
                                            "id": "border@" + layoutItem.layoutComponents[0].value,
                                        }],
                                        datecmp,
                                        ["div", {
                                            "class": "customError uiInputDefaultError uiInput uiInputNumber uiInput--default uiInput--input",
                                            "id": "Error@" + layoutItem.layoutComponents[0].value,
                                            "style": "display:none"
                                        }]
                                    ],
                                        function (newCmp) {
                                            if (component.isValid()) {
                                                var div = newCmp[0];
                                                newComponents.push(newCmp[1]);
                                                var innerDiv = newCmp[2];
                                                newComponents.push(innerDiv);
                                                div.set("v.body", newComponents);
                                                var body = component.get("v.body");
                                                body.push(div);
                                                component.set("v.body", body);
                                            }
                                        }
                                    );
                                } else {
                                    let datecmp;
                                    if (['StartDateTime', 'EndDateTime'].includes(layoutItem.layoutComponents[0].value)) {
                                        var fixedVal;
                                        var d = new Date();
                                        let seconds = parseInt(d.getSeconds());
                                        let minutes = parseInt(d.getMinutes());
                                        let hours = parseInt(d.getHours())
                                        if (minutes <= 30) {
                                            minutes = 30;
                                        } else {
                                            minutes = 0;
                                            hours += 1;
                                        }
                                        if (layoutItem.layoutComponents[0].value == 'EndDateTime') {
                                            hours += 1;
                                        }
                                        fixedVal = new Date(d.getFullYear(), d.getMonth(), d.getDate(), hours, minutes, seconds).toISOString();
                                        datecmp = ["c:DateToggleComponent", {
                                            "label": layoutItem.label,
                                            "value": tempDateTimeVal == '' ? fixedVal : tempDateTimeVal,
                                            "class": className,
                                            "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                            "fieldApiName": layoutItem.layoutComponents[0].value,
                                            "currentType": dateType,
                                        }];
                                    } else {
                                        datecmp = ["ui:inputDateTime",
                                            {
                                                "value": tempDateTimeVal,
                                                "label": layoutItem.label,
                                                "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                                "disabled": "true"
                                            }];
                                    }
                                    $A.createComponents([
                                        ["div", {
                                            "class": className + ' removehighlighted border@' + layoutItem.layoutComponents[0].value,
                                            "id": "border@" + layoutItem.layoutComponents[0].value,
                                        }],
                                        datcmp,
                                        ["div", {
                                            "class": "customError uiInputDefaultError uiInput uiInputNumber uiInput--default uiInput--input",
                                            "id": "Error@" + layoutItem.layoutComponents[0].value,
                                            "style": "display:none"
                                        }]
                                    ],
                                        function (newCmp) {
                                            if (component.isValid()) {
                                                var div = newCmp[0];
                                                newComponents.push(newCmp[1]);
                                                var innerDiv = newCmp[2];
                                                newComponents.push(innerDiv);
                                                div.set("v.body", newComponents);
                                                var body = component.get("v.body");
                                                body.push(div);
                                                component.set("v.body", body);
                                            }
                                        }
                                    );
                                }
                            }

                            //for time component
                            else if (layoutItem.layoutComponents[0].details && layoutItem.layoutComponents[0].details.type == "time") {
                                var tempTimeVal = '';
                                if (typeof responseValue.editTaskDetails[layoutItem.layoutComponents[0].value] === "undefined") {
                                    tempTimeVal = '';
                                } else {
                                    tempTimeVal = responseValue.editTaskDetails[layoutItem.layoutComponents[0].value];
									// start of changes by Aditya to convert milliseconds in time field to time format AAv3.0 on 19 Feb 2021
									var minutes = Math.floor((tempTimeVal / (1000 * 60)) % 60);
									var hours = Math.floor((tempTimeVal / (1000 * 60 * 60)) % 24);
									hours = (hours < 10) ? "0" + hours : hours;
									minutes = (minutes < 10) ? "0" + minutes : minutes;
									tempTimeVal = hours + ":" + minutes + ":" + "00" + "." + "000Z";
									// end of changes 
                                }
                                var newComponents = [];
                                if (layoutItem.editableForNew) {
                                    $A.createComponents([
                                        ["div", {
                                            "class": className + " border@" + layoutItem.layoutComponents[0].value,
                                            "id": "border@" + layoutItem.layoutComponents[0].value,
                                        }],
                                        ["lightning:input",
                                            {
                                                "label": layoutItem.label,
                                                "value": tempTimeVal,
                                                "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                                "type": "time",
                                                 "readonly": !layoutItem.editableForNew,  /* replaced "false" with "!layoutItem.editableForNew" for readonly by Aditya on 11 Feb 2021, bug - 00027419 for AA v3.0 */
                                                "required": layoutItem.required,
                                            }],
                                        ["div", {
                                            "class": "customError uiInputDefaultError uiInput uiInputNumber uiInput--default uiInput--input",
                                            "id": "Error@" + layoutItem.layoutComponents[0].value,
                                            "style": "display:none"
                                        }]
                                    ],
                                        function (newCmp) {
                                            var div = newCmp[0];
                                            newComponents.push(newCmp[1]);
                                            var innerDiv = newCmp[2];
                                            newComponents.push(innerDiv);
                                            div.set("v.body", newComponents);
                                            var body = component.get("v.body");
                                            body.push(div);
                                            component.set("v.body", body);
                                        }
                                    );
                                } else {
                                    $A.createComponent(
                                        "lightning:input",
                                        {
                                            "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                            "value": tempTimeVal,
                                            "label": layoutItem.label,
                                            "type": "time",
                                            "disabled": "true",
                                            "class": className + ' removehighlighted'
                                        },
                                        function (newCmp) {
                                            if (component.isValid()) {
                                                var body = component.get("v.body");
                                                body.push(newCmp);
                                                component.set("v.body", body);
                                            }
                                        }
                                    );
                                }
                            }

                            //for checkbox component
                            else if (layoutItem.layoutComponents[0].details && layoutItem.layoutComponents[0].details.type == "boolean"
                                && layoutItem.layoutComponents[0].value != "IsReminderSet") {
                                var tempCheckbox = '';
                                if (typeof responseValue.editTaskDetails[layoutItem.layoutComponents[0].value] === "undefined") {
                                    tempCheckbox = false;
                                } else {
                                    tempCheckbox = responseValue.editTaskDetails[layoutItem.layoutComponents[0].value];
                                }
                                try {
                                    if (layoutItem.editableForNew) {
                                        let chckboxCmp;
                                        if (layoutItem.layoutComponents[0].value == 'IsAllDayEvent') {
                                            chckboxCmp = ["ui:inputCheckbox", {
                                                "label": layoutItem.label,
                                                "value": tempCheckbox,
                                                "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                                "required": layoutItem.required,
                                                "change": component.getReference("c.handleAllDaySelect")
                                            }]
                                        } else {
                                            chckboxCmp = ["ui:inputCheckbox", {
                                                "label": layoutItem.label,
                                                "value": tempCheckbox,
                                                "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                                "required": layoutItem.required,
                                            }]
                                        }
                                        let isPrivateText = ["div", {
                                            "class": className
                                        }];
                                        if (layoutItem.layoutComponents[0].value == 'IsPrivate') {
                                            isPrivateText = ["aura:html", {
                                                tag: "div",
                                                HTMLAttributes: { "id": "IsPrivateCheckbox", "class": className + ' IsPrivateCheckbox' }
                                            }]
                                        }
                                        $A.createComponents([
                                            ["div", {
                                                "class": className
                                            }],
                                            chckboxCmp,
                                            isPrivateText
                                        ],
                                            function (newCmp) {
                                                if (component.isValid()) {
                                                    var div = newCmp[0];
                                                    var inputCheckbox;
                                                    if (layoutItem.layoutComponents[0].value == 'IsPrivate') {
                                                        inputCheckbox = [newCmp[1]];
                                                        var innerDiv = newCmp[2];
                                                        inputCheckbox.push(innerDiv);
                                                    } else {
                                                        inputCheckbox = newCmp[1];
                                                    }
                                                    div.set("v.body", inputCheckbox);
                                                    var body = component.get("v.body");
                                                    body.push(div);
                                                    component.set("v.body", body);
                                                }
                                            }
                                        );
                                    } else {
                                        let chckboxCmp;
                                        if (layoutItem.layoutComponents[0].value == 'IsAllDayEvent') {
                                            chckboxCmp = ["ui:outputCheckbox", {
                                                "label": layoutItem.label,
                                                "value": responseValue.editTaskDetails[layoutItem.layoutComponents[0].value],
                                                "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                                "required": layoutItem.required,
                                                "change": component.getReference("c.handleAllDaySelect")
                                            }]
                                        } else {
                                            chckboxCmp = ["ui:outputCheckbox", {
                                                "label": layoutItem.label,
                                                "value": responseValue.editTaskDetails[layoutItem.layoutComponents[0].value],
                                                "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                                "required": layoutItem.required
                                            }]
                                        }
                                        var isPrivateText = ["div", {
                                            "class": className
                                        }];
                                        if (layoutItem.layoutComponents[0].value == 'IsPrivate') {
                                            isPrivateText = ["aura:html", {
                                                tag: "div",
                                                HTMLAttributes: { "id": "IsPrivateCheckbox", "class": className + ' IsPrivateCheckbox' }
                                            }]
                                        }
                                        $A.createComponents([
                                            ["div", {
                                                "class": className
                                            }],
                                            chckboxCmp,
                                            isPrivateText
                                        ],
                                            function (newCmp) {
                                                if (component.isValid()) {
                                                    var div = newCmp[0];
                                                    var inputCheckbox;
                                                    if (layoutItem.layoutComponents[0].value == 'IsPrivate') {
                                                        inputCheckbox = [newCmp[1]];
                                                        var innerDiv = newCmp[2];
                                                        inputCheckbox.push(innerDiv);
                                                    } else {
                                                        inputCheckbox = newCmp[1];
                                                    }
                                                    div.set("v.body", inputCheckbox);
                                                    var body = component.get("v.body");
                                                    body.push(div);
                                                    component.set("v.body", body);
                                                }
                                            }
                                        );
                                    }
                                } catch (err) {
                                    console.log('checkbox ->' + err.message + '  -> ' + err.stack);
                                }
                            }

                            //for email component
                            else if (layoutItem.layoutComponents[0].details && layoutItem.layoutComponents[0].details.type == "email") {
                                var tempEmailVal = '';
                                if (typeof responseValue.editTaskDetails[layoutItem.layoutComponents[0].value] === "undefined") {
                                    tempEmailVal = '';
                                } else {
                                    tempEmailVal = responseValue.editTaskDetails[layoutItem.layoutComponents[0].value];
                                }
                                var newComponents = [];
                                $A.createComponents([
                                    ["div", {
                                        "class": className + " border@" + layoutItem.layoutComponents[0].value,
                                        "id": "border@" + layoutItem.layoutComponents[0].value,
                                    }],
                                    ["lightning:input",
                                        {
                                            "label": layoutItem.label,
                                            "value": tempEmailVal,
                                            "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                            "type": "email",
                                            "readonly": !layoutItem.editableForNew,
                                            "required": layoutItem.required,
                                        }],
                                    ["div", {
                                        "class": "customError uiInputDefaultError uiInput uiInputNumber uiInput--default uiInput--input",
                                        "id": "Error@" + layoutItem.layoutComponents[0].value,
                                        "style": "display:none"
                                    }]
                                ],
                                    function (newCmp) {
                                        var div = newCmp[0];
                                        newComponents.push(newCmp[1]);
                                        var innerDiv = newCmp[2];
                                        newComponents.push(innerDiv);
                                        div.set("v.body", newComponents);
                                        var body = component.get("v.body");
                                        body.push(div);
                                        component.set("v.body", body);
                                    }
                                );
                            }

                            // for number component
                            else if (layoutItem.layoutComponents[0].details && layoutItem.layoutComponents[0].details.type == "double") {

                                var decimalPlaces = layoutItem.layoutComponents[0].details.scale;
                                var decimalSize = '';
                                if (decimalPlaces != 0) {
                                    var multiplier = Math.pow(10, decimalPlaces - 1);
                                    decimalSize = 0.1 / multiplier;
                                } else {
                                    decimalSize = '0';
                                }

                                var tempNumVal = '';
                                if (typeof responseValue.editTaskDetails[layoutItem.layoutComponents[0].value] === "undefined") {
                                    tempNumVal = '';
                                } else {
                                    tempNumVal = responseValue.editTaskDetails[layoutItem.layoutComponents[0].value];
                                }
                                var newComponents = [];

                                $A.createComponents([
                                    ["div", {
                                        "class": className + " border@" + layoutItem.layoutComponents[0].value,
                                        "id": "border@" + layoutItem.layoutComponents[0].value,
                                    }],
                                    ["lightning:input", {
                                        "label": layoutItem.label,
                                        "value": tempNumVal,
                                        "class": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                        "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                        "maxlength": 16,
                                        "type": "number",
                                        "step": decimalSize,
                                        "readonly": !layoutItem.editableForNew,
                                        "required": layoutItem.required,
                                        "onchange": component.getReference("c.removeInvalidCharacter"),
                                    }],
                                    ["div", {
                                        "class": "customError uiInputDefaultError uiInput uiInputNumber uiInput--default uiInput--input",
                                        "id": "Error@" + layoutItem.layoutComponents[0].value,
                                        "style": "display:none"
                                    }]
                                ],
                                    function (newCmp) {
                                        if (component.isValid()) {
                                            var div = newCmp[0];
                                            newComponents.push(newCmp[1]);
                                            var innerDiv = newCmp[2];
                                            newComponents.push(innerDiv);
                                            div.set("v.body", newComponents);
                                            var body = component.get("v.body");
                                            body.push(div);
                                            component.set("v.body", body);
                                        }
                                    }
                                );
                            }

                            // for recordtype component
                            else if (layoutItem.layoutComponents[0].details && layoutItem.layoutComponents[0].details.type == "reference"
                                && layoutItem.layoutComponents[0].value == "RecordTypeId") {
                                var tempRectypeName = component.get("v.recTypeName");
                                if (tempRectypeName.toLowerCase() != 'master') {
                                    $A.createComponent(
                                        "lightning:input",
                                        {
                                            "label": layoutItem.label,
                                            "value": component.get("v.recTypeName"),
                                            "readonly": "true",
                                            "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                            "class": className + ' removehighlighted'
                                        },
                                        function (newCmp) {
                                            if (component.isValid()) {
                                                var body = component.get("v.body");
                                                body.push(newCmp);
                                                component.set("v.body", body);
                                                component.set("v.recordtypeExist", true);
                                            }
                                        }
                                    );
                                }
                                else {
                                    $A.createComponent(
                                        "lightning:input",
                                        {
                                            "label": layoutItem.label,
                                            "value": "",
                                            "readonly": "true",
                                            "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                            "class": className + ' removehighlighted'
                                        },
                                        function (newCmp) {
                                            if (component.isValid()) {
                                                var body = component.get("v.body");
                                                body.push(newCmp);
                                                component.set("v.body", body);
                                                component.set("v.recordtypeExist", false);
                                            }
                                        }
                                    );
                                }
                            }

                            //for currency component
                            else if (layoutItem.layoutComponents[0].details && layoutItem.layoutComponents[0].details.type == "currency") {
                                var tempCurrVal = '';
                                if (typeof responseValue.editTaskDetails[layoutItem.layoutComponents[0].value] === "undefined") {
                                    tempCurrVal = '';
                                } else {
                                    tempCurrVal = responseValue.editTaskDetails[layoutItem.layoutComponents[0].value];
                                }

                                var decimalPlacesforCurrency = layoutItem.layoutComponents[0].details.scale;
                                var decimalSizeforCurrency = '';
                                if (decimalPlacesforCurrency != 0) {
                                    var multiplier = Math.pow(10, decimalPlacesforCurrency - 1);
                                    decimalSizeforCurrency = 0.1 / multiplier;
                                } else {
                                    decimalSizeforCurrency = '0';
                                }

                                var newComponents = [];
                                $A.createComponents([
                                    ["div", {
                                        "class": className + " border@" + layoutItem.layoutComponents[0].value,
                                        "id": "border@" + layoutItem.layoutComponents[0].value,
                                    }],
                                    ["lightning:input", {
                                        "label": layoutItem.label,
                                        "value": tempCurrVal,
                                        "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                        "class": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                        "onchange": component.getReference("c.removeInvalidCharacter"),
                                        "maxlength": 16,
                                        "step": decimalSizeforCurrency,
                                        "type": "number",
                                        "formatter": "currency",
                                        "required": layoutItem.required,
                                        "readonly": !layoutItem.editableForNew
                                    }]
                                    ,
                                    ["div", {
                                        "class": "customError uiInputDefaultError uiInput uiInputNumber uiInput--default uiInput--input",
                                        "id": "Error@" + layoutItem.layoutComponents[0].value,
                                        "style": "display:none"
                                    }]
                                ],
                                    function (newCmp) {
                                        if (component.isValid()) {
                                            var div = newCmp[0];
                                            newComponents.push(newCmp[1]);
                                            var innerDiv = newCmp[2];
                                            newComponents.push(innerDiv);
                                            div.set("v.body", newComponents);
                                            var body = component.get("v.body");
                                            body.push(div);
                                            component.set("v.body", body);
                                        }
                                    }
                                );
                            }

                            //for percent component
                            else if (layoutItem.layoutComponents[0].details && layoutItem.layoutComponents[0].details.type == "percent") {
                                var tempPerVal = '';
                                if (typeof responseValue.editTaskDetails[layoutItem.layoutComponents[0].value] === "undefined") {
                                    tempPerVal = '';
                                } else {
                                    tempPerVal = responseValue.editTaskDetails[layoutItem.layoutComponents[0].value];
                                }
                                var decimalPlacesforPercent = layoutItem.layoutComponents[0].details.scale;
                                var decimalSizeforPercent = '';
                                if (decimalPlacesforPercent != 0) {
                                    var multiplier = Math.pow(10, decimalPlacesforPercent - 1);
                                    decimalSizeforPercent = 0.1 / multiplier;
                                } else {
                                    decimalSizeforPercent = '0';
                                }
                                var newComponents = [];
                                $A.createComponents([
                                    ["div", {
                                        "class": className + " border@" + layoutItem.layoutComponents[0].value,
                                        "id": "border@" + layoutItem.layoutComponents[0].value,
                                    }],
                                    ["lightning:input", {
                                        "label": layoutItem.label,
                                        "value": tempPerVal,
                                        "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                        "class": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                        "onchange": component.getReference("c.removeInvalidCharacter"),
                                        "maxlength": 16,
                                        "type": "number",
                                        "formatter": "percent-fixed",
                                        "step": decimalSizeforPercent,
                                        "readonly": !layoutItem.editableForNew,
                                        "required": layoutItem.required
                                    }],
                                    ["div", {
                                        "class": "customError uiInputDefaultError uiInput uiInputNumber uiInput--default uiInput--input",
                                        "id": "Error@" + layoutItem.layoutComponents[0].value,
                                        "style": "display:none"
                                    }]
                                ],
                                    function (newCmp) {
                                        if (component.isValid()) {
                                            var div = newCmp[0];
                                            newComponents.push(newCmp[1]);
                                            var innerDiv = newCmp[2];
                                            newComponents.push(innerDiv);
                                            div.set("v.body", newComponents);
                                            var body = component.get("v.body");
                                            body.push(div);
                                            component.set("v.body", body);
                                        }
                                    }
                                );
                            }

                            // reminder set field
                            else if (layoutItem.layoutComponents[0].details &&
                                layoutItem.layoutComponents[0].details.type == "boolean"
                                && layoutItem.layoutComponents[0].value == "IsReminderSet") {
                                var tempReminder = '';
                                var tempReminderDateTime = '';

                                if (typeof responseValue.editTaskDetails['ReminderDateTime'] === "undefined") {
                                    tempReminderDateTime = responseValue.currentDateTime;
                                } else {
                                    tempReminderDateTime = responseValue.editTaskDetails['ReminderDateTime'];
                                }

                                if (typeof responseValue.editTaskDetails['IsReminderSet'] === "undefined") {
                                    tempReminder = true;
                                } else {
                                    tempReminder = responseValue.editTaskDetails['IsReminderSet'];
                                }
                                var newComponents = [];
                                $A.createComponents([
                                    ["div", {
                                        "class": className + " divClass"
                                    }],
                                    ["ui:inputCheckbox", {
                                        "label": layoutItem.label,
                                        "value": tempReminder,
                                        "aura:id": "fieldAPI@IsReminderSet",
                                        "change": component.getReference("c.handlePress"),
                                        "readonly": !layoutItem.editableForNew,
                                        "required": layoutItem.required,
                                    }],
                                    ["div", {
                                        "class": "reminderClass border@ReminderDateTime",
                                        "id": "border@ReminderDateTime"
                                    }],
                                    ["ui:inputDateTime", {
                                        "value": tempReminderDateTime,
                                        "aura:id": "fieldAPI@ReminderDateTime",
                                        "format": dateFormatter,
                                        "displayDatePicker": "true",
                                        "class": "slds-input"
                                    }],
                                    ["div", {
                                        "class": "customError uiInputDefaultError uiInput uiInputNumber uiInput--default uiInput--input",
                                        "id": "Error@ReminderDateTime",
                                        "style": "display:none"
                                    }]
                                ],
                                    function (newCmp) {
                                        if (component.isValid()) {
                                            var div = newCmp[0];
                                            newComponents.push(newCmp[1]);
                                            var innerDiv = newCmp[2];
                                            var inputDateTime = newCmp[3];
                                            var errorDiv = newCmp[4];
                                            innerDiv.set("v.body", inputDateTime);
                                            newComponents.push(innerDiv);
                                            newComponents.push(errorDiv);
                                            div.set("v.body", newComponents);
                                            var body = component.get("v.body");
                                            body.push(div);
                                            component.set("v.body", body);
                                            component.set("v.IsReminderAvailable", true);
                                        }
                                    }
                                );
                            }

                            //for empty spaces component
                            else if (!layoutItem.layoutComponents[0].details) {
                                $A.createComponent(
                                    "span",
                                    {
                                        "label": "",
                                        "value": "",
                                        "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                        "id": "",
                                        "required": layoutItem.required,
                                        "class": className
                                    },
                                    function (newCmp) {
                                        if (component.isValid()) {
                                            var body = component.get("v.body");
                                            body.push(newCmp);
                                            component.set("v.body", body);
                                        }
                                    }
                                );
                            }

                            //for lookup component
                            else if (layoutItem.layoutComponents[0].details.type == "reference") {
                                // single select contact component

                                if (layoutItem.layoutComponents[0].value == "WhoId" && responseValue.isShareEnabled == false) {
                                    var lookupValue;
                                    if (typeof responseValue.editTaskDetails[layoutItem.layoutComponents[0].value] === "undefined") {
                                        lookupValue = '';
                                    } else {
                                        lookupValue = responseValue.editTaskDetails[layoutItem.layoutComponents[0].value];

                                    }

                                    var newComponents = [];
                                    $A.createComponents([
                                        ["div", {
                                            "class": className + " border@" + layoutItem.layoutComponents[0].value,
                                            "id": "border@" + layoutItem.layoutComponents[0].value,
                                        }],
                                        ["c:CustomLookup",
                                            {
                                                "label": layoutItem.label,
                                                "value": lookupValue,
                                                "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                                "currentRecordId": currentRecordCon,
                                                "parentRecordId": component.get("v.parentRecordId"),
                                                "fieldName": layoutItem.layoutComponents[0].value,
                                                "objectAPIName": "contact",
                                                "colWidth": className,
                                                "readonly": !layoutItem.editableForNew,
                                                "required": layoutItem.required,
                                            }],
                                        ["div", {
                                            "class": "customError uiInputDefaultError uiInput uiInputNumber uiInput--default uiInput--input",
                                            "id": "Error@" + layoutItem.layoutComponents[0].value,
                                            "style": "display:none"
                                        }]
                                    ],
                                        function (newCmp) {
                                            if (component.isValid()) {
                                                var div = newCmp[0];
                                                newComponents.push(newCmp[1]);
                                                var innerDiv = newCmp[2];
                                                newComponents.push(innerDiv);
                                                div.set("v.body", newComponents);
                                                var body = component.get("v.body");
                                                body.push(div);
                                                component.set("v.body", body);
                                            }
                                        }
                                    );
                                }
                                // multi select contact component
                                else if (layoutItem.layoutComponents[0].value == "WhoId" && responseValue.isShareEnabled == true) {
                                    var listRelcon = component.get("v.setRelConIds");
                                    var newComponents = [];
                                    $A.createComponents([
                                        ["div", {
                                            "class": className + " border@" + layoutItem.layoutComponents[0].value,
                                            "id": "border@" + layoutItem.layoutComponents[0].value,
                                        }],
                                        ["c:CustomMultipleLookup",
                                            {
                                                "label": layoutItem.label,
                                                "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                                "value": listRelcon,
                                                "relatedCons": responseValue.RelConIdsNames,
                                                "currentRecordId": currentRecordCon,
                                                "parentRecordId": component.get("v.parentRecordId"),
                                                "fieldName": layoutItem.layoutComponents[0].value,
                                                "multiContact": true,
                                                "colWidth": className,
                                                "objectAPIName": "contact",
                                                "readonly": !layoutItem.editableForNew,
                                                "required": layoutItem.required,
                                            }],
                                        ["div", {
                                            "class": "customError uiInputDefaultError uiInput uiInputNumber uiInput--default uiInput--input",
                                            "id": "Error@" + layoutItem.layoutComponents[0].value,
                                            "style": "display:none"
                                        }]
                                    ],
                                        function (newCmp) {
                                            if (component.isValid()) {
                                                var div = newCmp[0];
                                                newComponents.push(newCmp[1]);
                                                var innerDiv = newCmp[2];
                                                newComponents.push(innerDiv);
                                                div.set("v.body", newComponents);
                                                var body = component.get("v.body");
                                                body.push(div);
                                                component.set("v.body", body);
                                            }
                                        }
                                    );
                                }
                                // Related To component
                                else if (layoutItem.layoutComponents[0].value == "WhatId") {
                                    var WhatIdField;
                                    if (typeof responseValue.editTaskDetails[layoutItem.layoutComponents[0].value] === "undefined") {
                                        WhatIdField = '';
                                    } else {
                                        WhatIdField = responseValue.editTaskDetails.What.Name;
                                    }
                                    if (component.get("v.assignTaskId") != '' && WhatIdField != '') {
                                        $A.createComponent(
                                            "lightning:input",
                                            {
                                                "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                                "value": WhatIdField,
                                                "label": layoutItem.label,
                                                "readonly": true,
                                                "class": className + ' removehighlighted'
                                            },
                                            function (newCmp) {
                                                if (component.isValid()) {
                                                    var body = component.get("v.body");
                                                    body.push(newCmp);
                                                    component.set("v.body", body);
                                                }
                                            }
                                        );
                                    }
                                }
                                // lookup component
                                else {
                                    var lookupValue;
                                    if (typeof responseValue.editTaskDetails[layoutItem.layoutComponents[0].value] === "undefined") {
                                        lookupValue = '';
                                    } else {
                                        lookupValue = responseValue.editTaskDetails[layoutItem.layoutComponents[0].value];
                                    }
                                    if (layoutItem.layoutComponents[0].value == 'OwnerId') {
                                        lookupValue = lookupValue == '' ? $A.get("$SObjectType.CurrentUser.Id") : lookupValue;
                                        component.set("v.OwnerId", lookupValue);
                                    }
                                    var newComponents = [];
                                    $A.createComponents([
                                        ["div", {
                                            "class": className + " border@" + layoutItem.layoutComponents[0].value,
                                            "id": "border@" + layoutItem.layoutComponents[0].value,
                                        }],
                                        ["c:CustomLookup",
                                            {
                                                "label": layoutItem.label,
                                                "value": lookupValue,
                                                "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                                "parentRecordId": component.get("v.parentRecordId"),
                                                "fieldName": layoutItem.layoutComponents[0].value,
                                                "objectAPIName": ((layoutItem.layoutComponents[0].details.referenceTo).toString().replace('Calendar', '').replace(',', '')).toLowerCase(),
                                                "required": layoutItem.required,
                                                "colWidth": className,
                                                "readonly": !layoutItem.editableForNew,
                                            }],
                                        ["div", {
                                            "class": "customError uiInputDefaultError uiInput uiInputNumber uiInput--default uiInput--input",
                                            "id": "Error@" + layoutItem.layoutComponents[0].value,
                                            "style": "display:none"
                                        }]
                                    ],
                                        function (newCmp) {
                                            if (component.isValid()) {
                                                var div = newCmp[0];
                                                newComponents.push(newCmp[1]);
                                                var innerDiv = newCmp[2];
                                                newComponents.push(innerDiv);
                                                div.set("v.body", newComponents);
                                                var body = component.get("v.body");
                                                body.push(div);
                                                component.set("v.body", body);
                                            }
                                        }
                                    );
                                }

                            }

                            // for description fields
                            else if (layoutItem.layoutComponents[0].details &&
                                layoutItem.layoutComponents[0].value == "Description") {
                                component.set("v.isDescriptionFieldAvailable", true);
                            }

                            // for other fields
                            else {
                                var tempValue;
                                if (typeof responseValue.editTaskDetails[layoutItem.layoutComponents[0].value] === "undefined") {
                                    tempValue = '';
                                } else {
                                    tempValue = responseValue.editTaskDetails[layoutItem.layoutComponents[0].value];
                                }
                                var newComponents = [];
                                $A.createComponents([
                                    ["div", {
                                        "class": className + " border@" + layoutItem.layoutComponents[0].value,
                                        "id": "border@" + layoutItem.layoutComponents[0].value,
                                    }],
                                    ["lightning:input",
                                        {
                                            "label": layoutItem.label,
                                            "value": tempValue,
                                            "aura:id": "fieldAPI@" + layoutItem.layoutComponents[0].value,
                                            "readonly": !layoutItem.editableForNew,
                                            "required": layoutItem.required,
                                        }],
                                    ["div", {
                                        "class": "customError uiInputDefaultError uiInput uiInputNumber uiInput--default uiInput--input",
                                        "id": "Error@" + layoutItem.layoutComponents[0].value,
                                        "style": "display:none"
                                    }],
                                ],
                                    function (newCmp) {
                                        if (component.isValid()) {
                                            var div = newCmp[0];
                                            newComponents.push(newCmp[1]);
                                            var innerDiv = newCmp[2];
                                            newComponents.push(innerDiv);
                                            div.set("v.body", newComponents);
                                            var body = component.get("v.body");
                                            body.push(div);
                                            component.set("v.body", body);
                                        }
                                    }
                                );
                            }
                        }
                    }
                }
                else {
                    for (var j = 0; j < responseValue.editLayoutSections[i].layoutRows.length; j++) {
                        var layItems = responseValue.editLayoutSections[i].layoutRows[j].layoutItems;
                        for (var k = 0; k < layItems.length; k++) {
                            if (layItems[k].layoutComponents[0] && layItems[k].layoutComponents[0].value == 'Description') {
                                component.set("v.isDescriptionFieldAvailable", true);
                            }
                        }
                    }
                }
            }

            // description information section
            $A.createComponent(
                "ui:outputText",
                {
                    "label": "Description Information",
                    "class": "slds-section__title slds-theme--shade primaryPaletteBorder test-id__section-header-container test-id__section-header-title section-header-title slds-p-horizontal--small slds-truncate testClass",
                    "value": "Description Information"
                },
                function (newCmp) {
                    if (component.isValid()) {
                        var body = component.get("v.body");
                        body.push(newCmp);
                        component.set("v.body", body);
                    }
                }
            );
            //Show Attendees if SharedActivity is Enabled
            component.set("v.Attendees", responseValue.Attendees);
            if (responseValue.isShareEnabled == true && responseValue.isAttendeePresent) {
                var Attendees = [];
                //Added by Shashank for owner  change scenario for Attendees
                if (component.get("v.OwnerId")) {
                    Attendees.push(component.get("v.OwnerId"));
                }
                if (responseValue.Attendees) {
                    Attendees = [...Attendees, ...responseValue.Attendees];
                }
                $A.createComponent(
                    "c:CustomMultipleLookup",
                    {
                        "label": "Attendees",
                        "aura:id": "Attendees",
                        "value": Attendees,
                        "parentRecordId": component.get("v.parentRecordId"),
                        "currentRecordId": currentRecordRA,
                        "isevent": true,
                        "OwnerId": component.get("v.OwnerId"),
                        "class": "oneColClass",
                        "uniqueId": "Attendees"

                    },
                    function (newCmp) {
                        if (component.isValid()) {
                            var body = component.get("v.body");
                            body.push(newCmp);
                            component.set("v.body", body);
                        }
                    }
                );
            }

            // related associations field
            var listRelAssociation = [];
            if (responseValue.editTaskDetails['Related_Associations__c']) {
                listRelAssociation = responseValue.editTaskDetails['Related_Associations__c'].split(',');
            }
            $A.createComponent(
                "c:CustomMultipleLookup",
                {
                    "label": "Related Associations",
                    "aura:id": "RelatedAssociations",
                    "value": listRelAssociation,
                    "parentRecordId": component.get("v.parentRecordId"),
                    "currentRecordId": currentRecordRA,
                    "class": "oneColClass",
                    "uniqueId": "RelatedAssociations"
                },
                function (newCmp) {
                    if (component.isValid()) {
                        var body = component.get("v.body");
                        body.push(newCmp);
                        component.set("v.body", body);
                    }
                }
            );

            // comments field
            if (responseValue.isDescriptionFieldReadOrEditAccess && component.get("v.isDescriptionFieldAvailable") == true) {
                var tempDesc = '';
                if (typeof responseValue.editTaskDetails['Description'] === "undefined") {
                    tempDesc = '';
                } else {
                    tempDesc = responseValue.editTaskDetails['Description'];
                }
                var newComponents = [];
                $A.createComponents([
                    ["div", {
                        "class": "oneColClass border@Description",
                        "id": "border@Description",
                    }],
                    ["lightning:textarea",
                        {
                            "label": responseValue.commentFieldLabelName,
                            "value": tempDesc,
                            "aura:id": "fieldAPI@Description",
                            "maxlength": 32000,
                            "readonly": !responseValue.isDescriptionFieldReadOrEditAccess,
                            "required": responseValue.isDescriptionFieldRequiredAccess,
                        }],
                    ["div", {
                        "class": "customError uiInputDefaultError uiInput uiInputNumber uiInput--default uiInput--input",
                        "id": "Error@Description",
                        "style": "display:none"
                    }]
                ],
                    function (newCmp) {
                        if (component.isValid()) {
                            var div = newCmp[0];
                            newComponents.push(newCmp[1]);
                            var innerDiv = newCmp[2];
                            newComponents.push(innerDiv);
                            div.set("v.body", newComponents);
                            var body = component.get("v.body");
                            body.push(div);
                            component.set("v.body", body);
                        }
                    }
                );
            } else if (responseValue.isDescriptionFieldReadOrEditAccess == false && component.get("v.isDescriptionFieldAvailable") == true) {
                var tempDesc = '';
                if (typeof responseValue.editTaskDetails['Description'] === "undefined") {
                    tempDesc = '';
                } else {
                    tempDesc = responseValue.editTaskDetails['Description'];
                }
                $A.createComponent(
                    "lightning:textarea",
                    {
                        "label": responseValue.commentFieldLabelName,
                        "value": tempDesc,
                        "aura:id": "fieldAPI@Description",
                        "maxlength": 32000,
                        "readonly": true,
                        "required": responseValue.isDescriptionFieldRequiredAccess,
                        "class": "oneColClass removehighlighted"
                    },
                    function (newCmp) {
                        if (component.isValid()) {
                            var body = component.get("v.body");
                            body.push(newCmp);
                            component.set("v.body", body);
                        }
                    }
                );
            }

            // hepler method to get global action default values
            this.getDefaultValues(component, actName, responseValue);

        });

        $A.enqueueAction(action);
    },
    getDefaultValues: function (component, actName, pageLayoutResponse) {

        var action = component.get("c.getDefaultValues");
        action.setParams({
            "actionName": actName, "lstofApi": pageLayoutResponse.fieldAPIList,
            "sobjectName": component.get("v.sobjectName")
        });
        action.setCallback(this, function (response) {
            var responseValue = response.getReturnValue();
            if (JSON.stringify(pageLayoutResponse.editTaskDetails) === '{}') {
                // default values from schema
                if (JSON.stringify(responseValue) != "null") {
                    for (var key in responseValue.taskDefaultValues) {
                        var schemaDefaultValues = responseValue.taskDefaultValues;
                        if (component.find('fieldAPI@' + key)) {
                            component.find("fieldAPI@" + key).set("v.value", schemaDefaultValues[key]);
                        }
                    }
                }

                if (actName == "Log_a_Call_with_Multiple_Associations") {
                    if (component.find("fieldAPI@Status")) {
                        component.find("fieldAPI@Status").set("v.value", "Completed");
                    }
                    if (component.find("fieldAPI@Priority")) {
                        component.find("fieldAPI@Priority").set("v.value", "Normal");
                    }
                    if (component.find("fieldAPI@ActivityDate")) {
                        component.find("fieldAPI@ActivityDate").set("v.value", pageLayoutResponse.currentDate);
                    }
                    component.set("v.currentDate", pageLayoutResponse.currentDate);
                }

                // default values from global action
                if (JSON.stringify(responseValue) != "null") {
                    for (var key in responseValue.globalActionDefaultValues) {
                        var globalActValue = responseValue.globalActionDefaultValues;
                        if (key != "attributes" && key.indexOf('__DefaultFormula') == -1 && component.find('fieldAPI@' + key)) {
                            component.find("fieldAPI@" + key).set("v.value", globalActValue[key]);
                        }
                    }
                }
            }

            // change dependent picklist values on the basis of controlling picklist values
            var depenVSctrlMap = component.get("v.depenVSctrlMap");
            for (var key in depenVSctrlMap) {
                if (component.find('fieldAPI@' + depenVSctrlMap[key]) && component.find('fieldAPI@' + key)) {
                    // new task case
                    if (JSON.stringify(pageLayoutResponse.editTaskDetails) === '{}'
                        && component.find('fieldAPI@' + depenVSctrlMap[key]).get("v.value") != '') {
                        var childCmp = component.find('fieldAPI@' + key);
                        var childParam = component.find('fieldAPI@' + depenVSctrlMap[key]).get("v.value") + '¤¤' + depenVSctrlMap[key] + '¤' + key;
                        childCmp.dependentPicklistMethod(childParam);
                    }
                    // edit task case
                    else {
                        if (pageLayoutResponse.editTaskDetails[depenVSctrlMap[key]] != '' && pageLayoutResponse.editTaskDetails[depenVSctrlMap[key]]) {
                            var childCmp = component.find('fieldAPI@' + key);
                            var childParam = pageLayoutResponse.editTaskDetails[depenVSctrlMap[key]] + '¤¤' + depenVSctrlMap[key] + '¤' + key;
                            childCmp.dependentPicklistMethod(childParam);
                        }
                    }
                }

            }
            $A.util.addClass(component.find("mySpinner"), "slds-hide");
            /* For IsPrivate Checkbox Message */
            var parentDiv = document.getElementById("IsPrivateCheckbox");
            if (parentDiv) {
                parentDiv.innerHTML = 'Your private event details are also visible to your Salesforce admin and users with the View All Data permission. For more information, contact your Salesforce admin.';
            }

            // reminder field to show /hide
            if (component.get("v.IsReminderAvailable") == true) {
                if (component.find('fieldAPI@IsReminderSet').get("v.value") == true) {
                    component.find('fieldAPI@IsReminderSet').set("v.value", true);
                    var doc = document.getElementsByClassName('reminderClass');
                    doc[0].style.display = "block";
                } else {
                    var doc = document.getElementsByClassName('reminderClass');
                    doc[0].style.display = "none";
                }
            }
            $("#dummyInput").focus();
        });

        $A.enqueueAction(action);
    },

    // method to save task relations
    saveTaskRelation: function (component, helper, responseValue, lstContactId, isRedirect) {
        var action = component.get("c.saveTaskRelations");
        action.setParams({
            "taskObj": responseValue,
            "lstRelationId": lstContactId,
            "Attendees": component.get("v.Attendees"),
            "sobjectName": component.get("v.sobjectName")
        });
        action.setCallback(this, function (response) {
            var state = response.getState();
            if (state === "SUCCESS") {
                if (isRedirect == true) {
                    component.set('v.redirectBack', true);
                    component.set('v.redirectUrl', '/' + component.get("v.recordId"));
                    helper.closeRedirection(component, helper, true, false);
                    // window.parent.location = '/' + component.get("v.recordId");
                } else {
                    // event fires when new multi tagged task is created
                    if (component.get("v.recordId") == '' && component.get("v.assignTaskId") == '') {
                        var timelineEvent = $A.get("e.c:AddActivityToTimeline");//component.getEvent("addNewActivity");
                        timelineEvent.setParams({ "newActivityId": responseValue.Id });
                        timelineEvent.setParams({ "relatedAssociations": responseValue.Related_Associations__c + ',' + lstContactId });
                        timelineEvent.fire();
                    }
                    // event fire when edit multi tagged task from Timeline page
                    else if (component.get("v.assignTaskId") == '' && component.get("v.timelineEdit") == true) {
                        var timelineEvent1 = $A.get("e.c:RefreshTimeline");//component.getEvent("rfrshTimeline");
                        timelineEvent1.setParams({ "editedActivityId": responseValue.Id });
                        timelineEvent1.fire();
                    }
                    helper.closeRedirection(component, helper, true, false);
                    $("body").css("overflow", "auto");
                }
            } else if (state === "ERROR") {
                var errors = response.getError();
                if (errors) {
                    if (errors[0] && errors[0].message) {
                        var errorMsg = errors[0].message;
                        component.set("v.errorMsg", false);
                        component.set("v.errorMsg1", true);
                        var escapedValue = $('<div/>').html(errorMsg).text();
                        component.set("v.validationerror", escapedValue);
                    }
                }
            }
        });
        $A.enqueueAction(action);
    },

    skipfield: function (editLayoutSection, rowIndex, leftORright, className, component, isRelatedToVisible) {
        var skipfieldRows = false;
        if (editLayoutSection.layoutRows[rowIndex] && editLayoutSection.layoutRows[rowIndex].layoutItems[leftORright] && editLayoutSection.layoutRows[rowIndex].layoutItems[leftORright].layoutComponents[0]) {
            if ((editLayoutSection.layoutRows[rowIndex].layoutItems[leftORright].layoutComponents[0].value == "WhatId" && (isRelatedToVisible == '' || (isRelatedToVisible != '' && component.get("v.assignTaskId") == '') || (isRelatedToVisible == '' && component.get("v.assignTaskId") != ''))) || editLayoutSection.layoutRows[rowIndex].layoutItems[leftORright].layoutComponents[0].value == "Description" ||
                editLayoutSection.layoutRows[rowIndex].layoutItems[leftORright].layoutComponents[0].value == "IsRecurrence" || editLayoutSection.layoutRows[rowIndex].layoutItems[leftORright].layoutComponents[0].value == "RecurrenceInterval"
                || editLayoutSection.layoutRows[rowIndex].layoutItems[leftORright].layoutComponents[0].value == "RecurrenceRegeneratedType") {
                if (editLayoutSection.layoutRows[rowIndex].layoutItems[leftORright].layoutComponents[0].value == "Description") {
                    component.set("v.isDescriptionFieldAvailable", true);
                }
                skipfieldRows = true;
            }

        } else {
            skipfieldRows = false;
        }
        return skipfieldRows;
    },
    closeRedirection: function (component, helper, save, closeWindow) {
        if (component.get("v.isPhone")) {
            if (component.get("v.redirectBack")) {
                handleredirect();
            } else {
                window.history.back();
            }
        } else {
            if (component.get("v.redirectBack")) {
                handleredirect();
            } else {
                if (closeWindow) {
                    window.close();
                } else {
                    component.destroy();
                }
            }
        }
        $("body").css("overflow", "auto");
        function handleredirect() {
            let url = component.get("v.redirectUrl") ? component.get("v.redirectUrl") : '/00U';
            var urlEvent = $A.get("e.force:navigateToURL");
            urlEvent.setParams({
                "url": url
            });
            urlEvent.fire();
        }
    }
})