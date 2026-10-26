/*
    ** Project: 		ActivityAssociation Version 2.0
    ** Created Date:	25-April-2018
    ** Module: 			Multiple Association Popup
    ** Controller: 		MultipleAssociationPopupController
    ** Description:		Client side controller for Multiple Association Popup component
    ** Developer: 		Rohit Bisht
    ** Last Modified: 	Rohit Bisht (16-May-2018)
*/
({
    //Added by shashank for bug # 00029463 to refresh component context if same component is accessed multipleTimes.
    refreshCmp: function (component, event, helper) {
        $A.get('e.force:refreshView').fire();
    },
    //Method called on load of Multiple Association Popup component
    doInit: function (component, event, helper) {

        var myPageRef = component.get("v.pageReference");
        if (myPageRef && myPageRef.state) {
            if (!component.get("v.recordId") && myPageRef.state.c__recordId) {
                component.set("v.recordId", myPageRef.state.c__recordId);
            } if (!component.get("v.assignTaskId") && myPageRef.state.c__assignTaskId) {
                component.set("v.assignTaskId", myPageRef.state.c__assignTaskId);
            }
            if (!component.get("v.redirectUrl") && myPageRef.state.c__redirectUrl) {
                component.set("v.redirectUrl", myPageRef.state.c__redirectUrl);
            }
        }
        let url = window.location.href;
        if (url.includes('lightning/o/Event/new') || component.get("v.redirectUrl")) {
            component.set('v.redirectBack', true);
            if (component.get("v.redirectUrl")) {
                component.set("v.redirectUrl", component.get("v.redirectUrl").replace('%2F', '/'));
            }
        }
        let device = $A.get("$Browser.formFactor");
        let isPhone = $A.get("$Browser.isPhone");
        let isPhoneDevice = isPhone && device == 'PHONE';
        component.set("v.isPhone", isPhoneDevice);
        $("body").css("overflow", "hidden");
        // tab index issue
        $('#focusguard-2').on('focus', function () {
            $('#firstInput').focus();
        });

        $('#focusguard-1').on('focus', function () {
            $('#lastInput').focus();
        });

        if (component.get("v.recordId") != '') {
            var recordAccess = component.get("c.checkEditAccess");
            recordAccess.setParams({
                "recordId": component.get("v.recordId")
            });
            recordAccess.setCallback(this, function (response) {
                var state = response.getState();
                if (response.getReturnValue()) {
                    component.set("v.showEditError", false);
                    helper.doinitHelper(component, event, helper);
                } else {
                    component.set("v.showEditError", true);
                }
            });

            $A.enqueueAction(recordAccess);
        }
        else {
            helper.doinitHelper(component, event, helper);
        }
    },

    // method to close multiple association popup
    closePopup: function (component, event, helper) {
        $("body").css("overflow", "auto");
        //standard task edit from task page or multi tagged task edit from task page
        if ((component.get("v.taskDetail.isStnTask") == true && component.get("v.timelineEdit") == false) || (component.get("v.taskDetail.isStnTask") == false && component.get("v.recordId") != '' && component.get("v.assignTaskId") == '' && component.get("v.timelineEdit") == false)) {
            //Added for Followup Up Event Button by Shashank
            if (component.get('v.saveType') == 'insert') {
                helper.closeRedirection(component, helper, false, false);
            }
            else {
                var navEvt = $A.get("e.force:navigateToSObject");
                navEvt.setParams({
                    "recordId": component.get("v.recordId")
                });
                navEvt.fire();
            }
            //changes end for Followup Up Event Button by Shashank
        }
        //standard task edit from timline or multi tagged task edit from timline
        else if ((component.get("v.taskDetail.isStnTask") == true && component.get("v.timelineEdit") == true) || (component.get("v.taskDetail.isStnTask") == false && component.get("v.timelineEdit") == true)) {
            helper.closeRedirection(component, helper, false, false);
        }
        //Assign Multi Tagged
        else if (component.get("v.assignTaskId") != '') {
            helper.closeRedirection(component, helper, false, true);
        }
        else if (component.get("v.showEditError") == true) {
            var navEvt = $A.get("e.force:navigateToSObject");
            navEvt.setParams({
                "recordId": component.get("v.recordId")
            });
            navEvt.fire();
        } else {
            helper.closeRedirection(component, helper, false, false);
        }
    },

    // method to call the picklist component method to set dependent picklist value
    handleComponentEvent: function (component, event, helper) {
        var value = event.getParam("selectedValue");
        var parentPicklistValue = value.split("¤¤")[0]; //Maharastra
        var ctrlPicklistName = value.split("¤¤")[1]; //State__c
        var map1 = component.get("v.depenVSctrlMap");
        for (var key in map1) {
            if (map1[key] == ctrlPicklistName) {
                var childCmp = component.find('fieldAPI@' + key);
                var childParam = value + '¤' + key;
                childCmp.dependentPicklistMethod(childParam);
            }
        }
    },

    // method to save activity
    savePopup: function (component, event, helper) {
        try {
            // remove error from all fields
            if (component.get("v.requiredFldAPI") != '') {
                var requiredAPIFields = component.get("v.requiredFldAPI");
                for (var x = 0; x < requiredAPIFields.split(', ').length; x++) {
                    document.getElementById("Error@" + requiredAPIFields.split(', ')[x]).style.display = "none";
                    var element1 = document.getElementById("Error@" + requiredAPIFields.split(', ')[x]);
                    element1.innerHTML = "";
                    var element = document.getElementById("border@" + requiredAPIFields.split(', ')[x]);
                    element.classList.remove("errorBorder");
                }
            }

            //check whther the task is standard or multi tagged
            if (component.get("v.taskDetail.isStnTask") == false) {
                var requiredFields = '';
                var requiredAPIFields = '';
                var lstFields = component.get("v.fieldList");
                var detailtemp = {};

                // to set predefined value of fields in log a call
                var actName = component.get("v.actName");
                if (actName == "Log_a_Call_with_Multiple_Associations") {
                    detailtemp['Status'] = "Completed";
                    detailtemp['Priority'] = "Normal";
                    detailtemp['ActivityDate'] = component.get("v.currentDate");
                }

                if (component.get("v.recordTypeId") != '012000000000000AAA') {
                    detailtemp['RecordTypeId'] = component.get("v.recordTypeId");
                }
                for (var i = 0; i < lstFields.length; i++) {
                    if (component.get("v.recordId") != '') {
                        detailtemp['Id'] = component.get("v.recordId");
                    }
                    if (lstFields[i].toLowerCase() != 'whatid' && typeof component.find("fieldAPI@" + lstFields[i]) != 'undefined') {
                        if (!(lstFields[i] == 'ReminderDateTime' && component.get("v.IsReminderAvailable") == false)) {
                            if ((component.find("fieldAPI@" + lstFields[i]).get("v.required") == true &&
                                component.find("fieldAPI@" + lstFields[i]).get("v.value").toString().trim() != "") ||
                                (component.find("fieldAPI@" + lstFields[i]).get("v.required") == false)) {
                                if (lstFields[i].toLowerCase() == 'recordtypeid' && component.get("v.recordtypeExist") == true) {
                                    detailtemp['RecordTypeId'] = component.get("v.recordTypeId");
                                }
                                else if (lstFields[i].toLowerCase() != 'recordtypeid') {
                                    var fieldValue = component.find("fieldAPI@" + lstFields[i]).get("v.value");
                                    detailtemp[lstFields[i]] = fieldValue;
                                }
                            }
                            // store required fields if they are empty
                            else if (component.find("fieldAPI@" + lstFields[i]).get("v.label") != undefined) {
                                requiredFields += component.find("fieldAPI@" + lstFields[i]).get("v.label") + ', ';
                                requiredAPIFields += lstFields[i] + ', ';
                            }
                        }
                    }
                }
                // required fields are not empty
                if (requiredFields == '') {
                    var afterDateValidation = true;
                    var listofDates = component.get("v.lstDates");
                    var listofDateTime = component.get("v.lstDateTime");
                    if (component.get("v.IsReminderAvailable") == true && component.find("fieldAPI@IsReminderSet").get("v.value") == true) {
                        listofDateTime.push("ReminderDateTime");
                    }

                    // validate date fields
                    if (listofDates.length > 0) {
                        for (var i = 0; i < listofDates.length; i++) {
                            if (typeof component.find("fieldAPI@" + listofDates[i]) != 'undefined' &&
                                component.find("fieldAPI@" + listofDates[i]).get("v.value") != '') {
                                var dateValue = component.find("fieldAPI@" + listofDates[i]).get("v.value");
                                var dateinString = dateValue.toString();
                                var matches = /^(\d{4})[-](\d{2})[-](\d{2})$/.test(dateinString);
                                if (matches == false) {
                                    afterDateValidation = false;
                                    document.getElementById("Error@" + listofDates[i]).style.display = "block";
                                    var errorDiv = document.getElementById("Error@" + listofDates[i]);
                                    errorDiv.innerHTML = "Invalid data type.";
                                    var borderDiv = document.getElementById("border@" + listofDates[i]);
                                    borderDiv.classList.add("errorBorder");
                                    component.set("v.errorMsg", false);
                                    component.set("v.errorMsg1", true);
                                    component.set("v.validationerror", "The Record provided contains field(s) with invalid data.");
                                } else {
                                    document.getElementById("Error@" + listofDates[i]).style.display = "none";
                                    var errorDiv = document.getElementById("Error@" + listofDates[i]);
                                    errorDiv.innerHTML = "";
                                    var borderDiv = document.getElementById("border@" + listofDates[i]);
                                    borderDiv.classList.remove("errorBorder");
                                    component.set("v.errorMsg", false);
                                    component.set("v.errorMsg1", false);
                                }
                            }
                        }
                    }
                    // validate datetime fields
                    if (listofDateTime.length > 0) {
                        for (var i = 0; i < listofDateTime.length; i++) {
                            if (typeof component.find("fieldAPI@" + listofDateTime[i]) != 'undefined' &&
                                component.find("fieldAPI@" + listofDateTime[i]).get("v.value") != '') {
                                var datetimeValue = component.find("fieldAPI@" + listofDateTime[i]).get("v.value");
                                var datetimeinString = datetimeValue.toString();
                                var matches = /^(\d{4})\D?(0[1-9]|1[0-2])\D?([12]\d|0[1-9]|3[01])(\D?([01]\d|2[0-3])\D?([0-5]\d)\D?([0-5]\d)?\D?(\d{3})?([zZ]|([\+-])([01]\d|2[0-3])\D?([0-5]\d)?)?)?$/.test(datetimeinString);
                                if (matches == false) {
                                    afterDateValidation = false;
                                    document.getElementById("Error@" + listofDateTime[i]).style.display = "block";
                                    var errorDiv = document.getElementById("Error@" + listofDateTime[i]);
                                    errorDiv.innerHTML = "Invalid data type.";
                                    var borderDiv = document.getElementById("border@" + listofDateTime[i]);
                                    borderDiv.classList.add("errorBorder");
                                    component.set("v.errorMsg", false);
                                    component.set("v.errorMsg1", true);
                                    component.set("v.validationerror", "The Record provided contains field(s) with invalid data.");
                                } else {
                                    document.getElementById("Error@" + listofDateTime[i]).style.display = "none";
                                    var errorDiv = document.getElementById("Error@" + listofDateTime[i]);
                                    errorDiv.innerHTML = "";
                                    var borderDiv = document.getElementById("border@" + listofDateTime[i]);
                                    borderDiv.classList.remove("errorBorder");
                                    component.set("v.errorMsg", false);
                                    component.set("v.errorMsg1", false);
                                }
                            }

                        }
                    }

                    // after date & date time validation are successful
                    if (afterDateValidation == true) {
                        var relatedConNames = [];
                        var lstContactNames = '';
                        var relatedAssoNames = '';

                        // to get the secondary contact names if shared activity setting is on
                        if (component.get("v.sharedTask") == true && typeof component.find("fieldAPI@WhoId") != 'undefined') {
                            var lstContactId = component.find("fieldAPI@WhoId").get("v.value");
                            detailtemp["WhoId"] = lstContactId[0];  //primary contact id
                            lstContactNames = component.find("fieldAPI@WhoId").get("v.lstSelectedRecords");
                            if (lstContactNames.length > 1) {
                                for (var x = 1; x < lstContactNames.length; x++) {
                                    relatedConNames.push(' ' + lstContactNames[x].Name);
                                }
                                relatedConNames.sort(function (a, b) {
                                    var comparison = a.toLowerCase().localeCompare(b.toLowerCase());
                                    if (comparison === 0) {
                                        return a.localeCompare(b);
                                    }
                                    return comparison;
                                });
                                relatedConNames = 'Related Contacts:' + relatedConNames.toString() + '\n';
                            }
                        }

                        // to get the related associations names
                        let AttendeeChilds = component.find("Attendees");
                        var Attendees = [];
                        if (AttendeeChilds) {
                            var relatedAttendeeIds = AttendeeChilds.get("v.value");
                            if (relatedAttendeeIds.length > 0) {
                                Attendees = relatedAttendeeIds.toString().split(',');
                                let currentUserId = component.get("v.OwnerId");
                                Attendees = Attendees.filter(val => val != currentUserId);
                            }
                            component.set("v.Attendees", Attendees);
                        }

                        // to get the related associations names
                        var relatedAssoIds = component.find("RelatedAssociations").get("v.value");
                        detailtemp["Related_Associations__c"] = relatedAssoIds.toString();
                        var relatedAssoNamesLst = component.find("RelatedAssociations").get("v.lstSelectedRecords");
                        if (relatedAssoNamesLst.length >= 1) {
                            for (var x in relatedAssoNamesLst) {
                                relatedAssoNames += relatedAssoNamesLst[x].Name + ', ';
                            }
                            relatedAssoNames = relatedAssoNames.substring(0, relatedAssoNames.length - 2);
                            relatedAssoNames = 'Related Associations: ' + relatedAssoNames;
                        }

                        // logic to add related contacts & related Associations in description
                        if ((component.get("v.sharedTask") == true && lstContactNames.length > 1 && relatedAssoNamesLst.length >= 1) ||
                            relatedAssoNamesLst.length >= 1) {
                            var oldCommentText = '';
                            if (component.get("v.isDescriptionFieldAvailable") == true) {
                                oldCommentText = component.find("fieldAPI@Description").get("v.value");
                            }
                            var updatedComment = relatedConNames + relatedAssoNames + '\n--------------------------------------------------------------------------------\n' + oldCommentText;
                            detailtemp["Description"] = updatedComment;
                        }

                        // logic for task sub type
                        if (component.get("v.actName") != "" && component.get("v.actName") == "New_Event_with_Multiple_Associations") {
                            detailtemp["TaskSubtype"] = "Event";
                        }
                        else if (component.get("v.actName") != "" && component.get("v.actName") == "Log_a_Call_with_Multiple_Associations") {
                            detailtemp["TaskSubtype"] = "Call";
                        }

                        // logic for reminder set
                        if (component.get("v.IsReminderAvailable") == true && component.find("fieldAPI@IsReminderSet").get("v.value") == true) {
                            if (component.find("fieldAPI@ReminderDateTime").get("v.value") == '') {
                                detailtemp['ReminderDateTime'] = component.get("v.currentDateTime");
                            } else {
                                detailtemp["ReminderDateTime"] = component.find("fieldAPI@ReminderDateTime").get("v.value");
                            }
                        } else if (component.get("v.IsReminderAvailable") == true && component.find("fieldAPI@IsReminderSet").get("v.value") == false) {
                            detailtemp['ReminderDateTime'] = "";
                        }

                        // for adding id in task object for assign multiple assocation case
                        if (component.get("v.assignTaskId") != '') {
                            detailtemp['Id'] = component.get("v.assignTaskId");
                            component.set("v.recordId", component.get("v.assignTaskId"));
                        }
                        component.set("v.newTask", detailtemp);
                        var setRelatedContactIds = component.get("v.setRelConIds");
                        var newTask = component.get("v.newTask");
                        if (!(newTask['IsPrivate'] && newTask['IsPrivate'] == true &&
                            (Attendees.length > 0 || lstContactId.length > 0 || (newTask['Related_Associations__c'] && newTask['Related_Associations__c'].length > 0)))) {
                            var action = component.get("c.saveActivity");
                            var saveType = component.get("v.saveType");

                            action.setParams({
                                "taskObj": newTask,
                                "relConIds": setRelatedContactIds,
                                "sobjectName": component.get("v.sobjectName"),
                                "saveType": saveType,
                                "label": "Event"
                            });
                            action.setCallback(this, function (response) {
                                var responseValue = response.getReturnValue();
                                var state = response.getState();
                                if (state === "SUCCESS") {
                                    //commented for Folloup Up Event Button by Shashank
                                    /* if(component.get("v.saveType") === "insert") {
                                         var navEvt = $A.get("e.force:navigateToSObject");
                                         navEvt.setParams({
                                             "recordId": responseValue.Id
                                         });
                                         navEvt.fire();
                                         return;
                                     }*/
                                    // new multi tagged task case
                                    if (component.get("v.recordId") == '' && component.get("v.assignTaskId") == '') {
                                        var toastEvent = $A.get("e.force:showToast");
                                        var taskBlnk = 'Event';
                                        if (responseValue.Subject == '') {
                                            responseValue.Subject = 'Event';
                                            taskBlnk = '';
                                        }
                                        toastEvent.setParams({
                                            message: 'Event was created',
                                            messageTemplate: taskBlnk + ' {0} was created',
                                            messageTemplateData: [{
                                                url: '/' + responseValue.Id,
                                                label: responseValue.Subject,
                                            }],
                                            duration: ' 5000',
                                            key: 'info_alt',
                                            type: 'success',
                                            mode: 'dismissible'
                                        });
                                        toastEvent.fire();
                                        if (component.get("v.sharedTask") == true && typeof component.find("fieldAPI@WhoId") != 'undefined' /* && lstContactId.length > 1*/) {
                                            helper.saveTaskRelation(component, helper, responseValue, lstContactId, false);

                                        } else {
                                            //bug no: 00028063 AA 2.5 fixed by Jonson
                                            if (component.get("v.applyCss")) {
                                                var navEvt = $A.get("e.force:navigateToSObject");
                                                navEvt.setParams({
                                                    "recordId": responseValue.Id
                                                });
                                                navEvt.fire();
                                            } else {
                                                var timelineEvent = $A.get("e.c:AddActivityToTimeline");//component.getEvent("addNewActivity");
                                                timelineEvent.setParams({ "newActivityId": responseValue.Id });
                                                timelineEvent.setParams({ "relatedAssociations": responseValue.Related_Associations__c + ',' + responseValue.WhoId });
                                                timelineEvent.fire();
                                            }
                                            $("body").css("overflow", "auto");
                                            helper.closeRedirection(component, helper, true, false);

                                        }
                                    }
                                    //Added by Nishit
                                    //create multi tagged follow up task case from task detail page
                                    else if (component.get("v.assignTaskId") == '' && component.get("v.timelineEdit") == false && component.get("v.saveType") === "insert") {
                                        var toastEvent = $A.get("e.force:showToast");
                                        toastEvent.setParams({
                                            message: 'Event ' + responseValue.Subject + ' was saved',
                                            messageTemplate: 'Event {0} was created',
                                            messageTemplateData: [{
                                                url: '/' + responseValue.Id,
                                                label: responseValue.Subject,
                                            }],
                                            duration: ' 10000',
                                            key: 'info_alt',
                                            type: 'success',
                                            mode: 'dismissible'
                                        });
                                        toastEvent.fire();
                                        if (component.get("v.sharedTask") == true && typeof component.find("fieldAPI@WhoId") != 'undefined' && lstContactId.length > 1) {
                                            helper.saveTaskRelation(component, helper, responseValue, lstContactId, true);
                                        } else {
                                            helper.closeRedirection(component, helper, true, false);
                                        }
                                    }
                                    // edit multi tagged task case from task detail page
                                    else if (component.get("v.assignTaskId") == '' && component.get("v.timelineEdit") == false) {
                                        var toastEvent = $A.get("e.force:showToast");
                                        toastEvent.setParams({
                                            message: 'Event ' + responseValue.Subject + ' was saved',
                                            duration: ' 5000',
                                            key: 'info_alt',
                                            type: 'success',
                                            mode: 'dismissible'
                                        });
                                        toastEvent.fire();
                                        if (component.get("v.sharedTask") == true && typeof component.find("fieldAPI@WhoId") != 'undefined'  /* && lstContactId.length > 1*/) {
                                            helper.saveTaskRelation(component, helper, responseValue, lstContactId, true);
                                        } else {
                                            component.set('v.redirectBack', true);
                                            component.set('v.redirectUrl', '/' + component.get("v.recordId"));
                                            helper.closeRedirection(component, helper, true, false);
                                            //  window.parent.location = '/' + component.get("v.recordId");
                                        }
                                    }
                                    // edit multi tagged task case from Timeline page
                                    else if (component.get("v.assignTaskId") == '' && component.get("v.timelineEdit") == true) {
                                        var toastEvent = $A.get("e.force:showToast");
                                        var taskBlnk = 'Event';
                                        if (responseValue.Subject == '') {
                                            responseValue.Subject = 'Event';
                                            taskBlnk = '';
                                        }
                                        toastEvent.setParams({
                                            message: 'Event was saved',
                                            messageTemplate: taskBlnk + ' {0} was saved',
                                            messageTemplateData: [{
                                                url: '/' + responseValue.Id,
                                                label: responseValue.Subject,
                                            }],
                                            duration: ' 5000',
                                            key: 'info_alt',
                                            type: 'success',
                                            mode: 'dismissible'
                                        });
                                        toastEvent.fire();
                                        if (component.get("v.sharedTask") == true && typeof component.find("fieldAPI@WhoId") != 'undefined' /* && lstContactId.length > 1*/) {
                                            helper.saveTaskRelation(component, helper, responseValue, lstContactId, false);
                                        }
                                        else {
                                            var timelineEvent1 = $A.get("e.c:RefreshTimeline");//component.getEvent("rfrshTimeline");
                                            timelineEvent1.setParams({ "editedActivityId": responseValue.Id });
                                            timelineEvent1.fire();
                                            $("body").css("overflow", "auto");
                                            helper.closeRedirection(component, helper, true, false);

                                        }
                                    }
                                    // Assign Multiple associations case
                                    else {
                                        var toastEvent = $A.get("e.force:showToast");
                                        toastEvent.setParams({
                                            message: 'Event ' + responseValue.Subject + ' was saved',
                                            duration: ' 5000',
                                            key: 'info_alt',
                                            type: 'success',
                                            mode: 'dismissible'
                                        });
                                        toastEvent.fire();
                                        if (component.get("v.sharedTask") == true && typeof component.find("fieldAPI@WhoId") != 'undefined'  /* && lstContactId.length > 1*/) {
                                            helper.saveTaskRelation(component, helper, responseValue, lstContactId, true);
                                        } else {
                                            component.set('v.redirectBack', true);
                                            component.set('v.redirectUrl', '/' + responseValue.Id);
                                            helper.closeRedirection(component, helper, true, false);
                                            //window.parent.location = '/' + responseValue.Id;
                                        }
                                    }
                                }
                                else if (state === "ERROR") {
                                    var errors = response.getError();
                                    if (errors) {
                                        if (errors[0] && errors[0].message) {
                                            var errorMsg = errors[0].message.split('¤');
                                            component.set("v.errorMsg", false);
                                            component.set("v.errorMsg1", true);
                                            var escapedValue = $('<div/>').html(errorMsg[0]).text();
                                            component.set("v.validationerror", escapedValue);
                                            if (errorMsg.length > 1) {
                                                var fieldAPI = errorMsg[1].substring(1, errorMsg[1].length - 1);
                                                document.getElementById("Error@" + fieldAPI).style.display = "block";
                                                var errorDiv = document.getElementById("Error@" + fieldAPI);
                                                errorDiv.innerHTML = errorMsg[0];
                                                var borderDiv = document.getElementById("border@" + fieldAPI);
                                                borderDiv.classList.add("errorBorder");
                                            }
                                        }
                                    }
                                }
                            });
                            $A.enqueueAction(action);
                        }
                        else {
                            let errorMsg = '';
                            if (Attendees.length > 0) {
                                errorMsg = 'You cannot add a who, what, or invitee to a private event.'
                            } else if (lstContactId.length > 0) {
                                errorMsg = 'You can’t relate a private event to a contact or lead.';
                            } else {
                                errorMsg = 'You can’t relate a private event to an account, opportunity, or other object.';
                            }
                            component.set("v.errorMsg", false);
                            component.set("v.errorMsg1", true);
                            component.set("v.validationerror", errorMsg);
                        }
                    } else {
                        component.set("v.errorMsg", false);
                        component.set("v.errorMsg1", true);
                        component.set("v.validationerror", "The Record provided contains field(s) with invalid data.");
                    }
                }
                // required fields error
                else {
                    requiredFields = requiredFields.substring(0, requiredFields.length - 2);
                    component.set("v.requiredFld", requiredFields);
                    component.set("v.errorMsg", true);
                    requiredAPIFields = requiredAPIFields.substring(0, requiredAPIFields.length - 2);
                    component.set("v.requiredFldAPI", requiredAPIFields);
                    for (var x = 0; x < requiredAPIFields.split(', ').length; x++) {
                        document.getElementById("Error@" + requiredAPIFields.split(', ')[x]).style.display = "block";
                        if (component.find("fieldAPI@" + requiredAPIFields.split(', ')[x]).get("v.SearchKeyWord") != ''
                            && component.find("fieldAPI@" + requiredAPIFields.split(', ')[x]).get("v.SearchKeyWord") != undefined) {
                            var errorDiv = document.getElementById("Error@" + requiredAPIFields.split(', ')[x]);
                            errorDiv.innerHTML = "An invalid option has been chosen.";
                        } else {
                            var errorDiv = document.getElementById("Error@" + requiredAPIFields.split(', ')[x]);
                            errorDiv.innerHTML = "Complete this field";
                        }
                        var borderDiv = document.getElementById("border@" + requiredAPIFields.split(', ')[x]);
                        borderDiv.classList.add("errorBorder");
                    }
                }
            }
            // standard task case
            else {
                component.find("stnEdit").get("e.recordSave").fire();
            }
        }
        catch (err) {
            component.set("v.errorMsg", false);
            component.set("v.errorMsg1", true);
            component.set("v.validationerror", err);
            console.log(err.message + ' stack ' + err.stack);
        }
    },

    // method calls when standard task is saved
    handleSaveSuccess: function (component, event, helper) {
        var toastEvent = $A.get("e.force:showToast");
        toastEvent.setParams({
            message: 'Event was saved',
            duration: ' 5000',
            key: 'info_alt',
            type: 'success',
            mode: 'dismissible'
        });
        toastEvent.fire();

        if (component.get("v.timelineEdit") == true) {
            var timelineEvent1 = $A.get("e.c:RefreshTimeline");//component.getEvent("rfrshTimeline");
            timelineEvent1.setParams({ "editedActivityId": component.get("v.recordId") });
            timelineEvent1.fire();
            setTimeout(function () {
                helper.closeRedirection(component, helper, true, false);
                $("body").css("overflow", "auto");
            }, "0");
        }
        else {
            component.set('v.redirectBack', true);
            component.set('v.redirectUrl', '/' + component.get("v.recordId"));
            helper.closeRedirection(component, helper, true, false);
            //window.parent.location = '/' + component.get("v.recordId");
        }
    },

    //method to show/hide reminder date time field, according to reminder checkbox
    handlePress: function (cmp, evt) {
        var checkCmp = cmp.find("fieldAPI@IsReminderSet");
        if (checkCmp.get("v.value") == true) {
            var doc = document.getElementsByClassName('reminderClass');
            doc[0].style.display = "block";
        } else {
            var doc = document.getElementsByClassName('reminderClass');
            doc[0].style.display = "none";
        }
    },
    //Added by Shashank for Switching Date Types Based on IsAllDayEvent Flag 
    handleAllDaySelect: function (component, event, helper) {
        var checkCmp = component.find("fieldAPI@IsAllDayEvent");
        let selected = checkCmp.get("v.value");
        var startDate = component.find("fieldAPI@StartDateTime");
        var endDate = component.find("fieldAPI@EndDateTime");
        if (startDate) {
            startDate.switchdateType(selected);
        }
        if (endDate) {
            endDate.switchdateType(selected);
        }
    },
    // method to close error popup
    closeModal: function (component, event, helper) {
        $("body").css("overflow", "auto");
        var navEvt = $A.get("e.force:navigateToSObject");
        navEvt.setParams({
            "recordId": component.get("v.recordId")
        });
        navEvt.fire();
    },

    // method to change reminder datetime according to due date
    changeReminder: function (component, event, helper) {
        if (component.find("fieldAPI@IsReminderSet")) {
            var selectedduedate = component.find("fieldAPI@ActivityDate").get("v.value");
            var currentdate = component.get("v.currentDate");
            if (selectedduedate > currentdate) {
                var datestring = selectedduedate.split('-');
                var date = (datestring[2] - 1).toString();
                var dateTimeString = datestring[0] + '-' + datestring[1] + '-' + date.substring(0, 2) + ' 19:30:00';
                var getReminderdt = component.get("c.getReminderDateTime");
                getReminderdt.setParams({
                    "updatedReminderDatetime": dateTimeString
                });
                getReminderdt.setCallback(this, function (response) {
                    var state = response.getState();
                    if (state === "SUCCESS") {
                        component.find("fieldAPI@ReminderDateTime").set("v.value", response.getReturnValue());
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

                $A.enqueueAction(getReminderdt);
            } else {
                var currentdatetime = component.get("v.currentDateTime");
                component.find("fieldAPI@ReminderDateTime").set("v.value", currentdatetime);
            }
        }
    },
    removeInvalidCharacter: function (component, event, helper) {
        var currentComponent = event.getSource().get("v.class");
        var compValue = event.getSource().get("v.value");
        var updatedValue = compValue.replace(/[^\d.-]/g, '');
        component.find(currentComponent).set("v.value", updatedValue);
    },
    //Added by Shashank for owner  change scenario for Attendees
    handleOwnerChange: function (component, event, helper) {

        var ownerInstance = component.find("Attendees");
        let currentOwnerId = component.get("v.OwnerId");
        let currentValue = (ownerInstance.get("v.value") || '').filter(val => val != currentOwnerId);
        let selectedOwner = event.getParam("recordByEvent");
        if (selectedOwner['Id']) {
            if (!currentValue.includes(selectedOwner['Id'])) {
                currentValue.unshift(selectedOwner['Id']);
            }
        }
        ownerInstance.set("v.value", currentValue);
        ownerInstance.set("v.OwnerId", selectedOwner['Id']);
        ownerInstance.ownerChanged();
        component.set("v.OwnerId", selectedOwner['Id']);
    },
    //Added by Shashank for Start Date Change Scenario, by default it sets enddate to one hour surplus of startdate
    handledateToggle: function (component, event, helper) {
        var childCmp = component.find('fieldAPI@' + 'EndDateTime');
        let currentValue = event.getParam('updatedDate');
        let startdate = new Date(currentValue);
        startdate.setHours(startdate.getHours() + 1);
        currentValue = startdate.toISOString();
        if (childCmp) {
            childCmp.set("v.value", currentValue);
        }
    },
    handleTouchMove: function (component, event, helper) {
        event.stopPropagation();
    }
})