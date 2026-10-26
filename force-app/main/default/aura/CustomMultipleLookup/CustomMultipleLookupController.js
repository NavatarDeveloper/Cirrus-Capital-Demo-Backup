/*
    ** Project: 		ActivityAssociation Version 2.0
    ** Created Date:	30-April-2018
    ** Module: 			Custom Multiple Lookup
    ** Controller: 		CustomMultipleLookupController
    ** Description:		Client side controller for Custom Multiple Lookup component
    ** Developer: 		Rohit Bisht
    ** Last Modified: 	Rohit Bisht (16-May-2018)
*/
({
    //method calls onload of this component
    doInit: function (component, event, helper) {
        let device = $A.get("$Browser.formFactor");
        let isPhone = $A.get("$Browser.isPhone");
        let isPhoneDevice = isPhone && device == 'PHONE';
        component.set("v.isPhone", isPhoneDevice);
        //added by shashank for bug #00029465
        let uniqueId = parseInt(Math.random() * 70000 + Math.random() * 1000 + Math.random() * 100 + Math.random() * 10);
        component.set("v.uniqueId", uniqueId);
        component.set("v.listSelectedItems", []);
        component.set("v.lstSelectedRecords", []);
        component.set("v.listSelectedIds", []);
        component.set("v.lstSelectedRecordsIcon", []);
        component.set("v.SearchKeyWord", "");
        component.set("v.errorMessage", '');
        console.log('value of multilookup' + component.get("v.value") + '-' + component.get("v.lstSelectedRecords"));
        // multi select contact lookup
        if (component.get("v.multiContact") == true) {
            var getObject = component.get("c.getObjectDetails");
            getObject.setParams({
                objName: component.get("v.objectAPIName")
            });
            getObject.setCallback(this, function (response) {
                var state = response.getState();
                var responseValue = response.getReturnValue();
                if (state === "SUCCESS") {
                    component.set("v.objectAPIName", responseValue.objectName);
                    component.set("v.objectPlaceholder", responseValue.pluralLabel);
                    component.set("v.IconName", responseValue.IconName);
                    component.set("v.objectLabel", responseValue.objectLabel);
                    component.set("v.isCreatable", responseValue.isCreateableAccess);
                    if (component.get("v.currentRecordId") != '' && component.get("v.currentRecordId") != undefined) {
                        helper.getParentRecord(component, event, helper);
                    }
                    if (component.get("v.relatedCons").length > 0) {
                        var allConIds = component.get("v.relatedCons");
                        helper.getRelConRecords(component, event, helper, allConIds);
                    }
                } else if (state === "ERROR") {
                    var errors = responseValue.getError();
                    if (errors) {
                        component.set("v.errorMessage", errors[0].message);
                    }
                }
            });
            $A.enqueueAction(getObject);
        }

        // Related Association Lookup
        else {
            var getObjectList = component.get("c.getObjects");
            /* Added by Shashank for Event Related Associations */
            let boolValue = component.get("v.isevent");
            getObjectList.setParams({
                isevent: boolValue
            });
            /* Addition End by Shashank for Event Related Associations */
            getObjectList.setCallback(this, function (response) {
                var state = response.getState();
                var result = response.getReturnValue();
                if (state === "SUCCESS") {
                    // console.log('result' + JSON.stringify(result));
                    component.set("v.lstObjects", result);
                    component.set("v.IconName", result[0].IconName);
                    component.set("v.objectPlaceholder", result[0].pluralLabel);
                    component.set("v.objectLabel", result[0].objectLabel);
                    component.set("v.objectAPIName", result[0].objectName);
                    component.set("v.isCreatable", result[0].isCreateableAccess);
                    if (component.get("v.currentRecordId") != '' && component.get("v.currentRecordId") != undefined && !boolValue) {
                        helper.getParentRecord(component, event, helper);
                    }
                    if (component.get("v.value").length > 0) {
                        var relAssoIds = component.get("v.value");
                        helper.getRelAssoRecords(component, event, helper, relAssoIds);
                    }
                } else if (state === "ERROR") {
                    var errors = responseValue.getError();
                    if (errors) {
                        component.set("v.errorMessage", errors[0].message);
                    }
                }
            });
            $A.enqueueAction(getObjectList);
        }

        $(document).mousedown(function (e) {
            //added by shashank for bug #00029465
            //added uniqueId concept for unique Id's as JQuery gets conflict with redundant component with same id By Shashank
            let uniqueId = component.get("v.uniqueId");

            if (uniqueId) {
                var container = '';
                if (component.get("v.multiContact")) {
                    container = $("#multiContact" + uniqueId);
                } else {
                    container = $("#relatedAssociation" + uniqueId);
                }

                // if the target of the click isn't the container nor a descendant of the container
                if (!container.is(e.target) && container.has(e.target).length === 0 && container.css('display') == "block") {
                    component.set("v.listOfSearchRecords", null);
                    component.set("v.showNoResultsMessage", false);
                    var forclose = component.find("searchRes1");
                    $A.util.addClass(forclose, 'slds-is-close');
                    $A.util.removeClass(forclose, 'slds-is-open');
                }
                container = $("#objDropdown" + uniqueId);
                // if the target of the click isn't the container nor a descendant of the container
                if (!container.is(e.target) && container.has(e.target).length === 0 && container.css('display') == "flex") {
                    var objs = component.find("objectLst");
                    $A.util.removeClass(objs, "slds-is-open");
                }
            }

        });
    },

    //Get Default 5 Records order by last viewed DESC
    onfocus: function (component, event, helper) {
        // show the spinner,show child search result component and call helper function
        $A.util.removeClass(component.find("mySpinner"), "slds-hide");
        component.set("v.listOfSearchRecords", null);
        component.set("v.showNoResultsMessage", false);
        var forOpen = component.find("searchRes1");
        $A.util.addClass(forOpen, 'slds-is-open');
        $A.util.removeClass(forOpen, 'slds-is-close');
        var objs = component.find("objectLst");
        $A.util.removeClass(objs, 'slds-is-open');
        $A.util.addClass(objs, 'slds-is-close');
        var getInputkeyWord = component.get("v.SearchKeyWord");
        helper.searchHelper(component, event, getInputkeyWord);
    },

    //Get Records based on input
    keyPressController: function (component, event, helper) {
        $A.util.removeClass(component.find("mySpinner"), "slds-hide");
        // get the search Input keyword
        var getInputkeyWord = component.get("v.SearchKeyWord");
        // check if getInputKeyWord size id more then 0 then open the lookup result List and
        if (getInputkeyWord.length > 0) {
            var forOpen = component.find("searchRes1");
            $A.util.addClass(forOpen, 'slds-is-open');
            $A.util.removeClass(forOpen, 'slds-is-close');
            helper.searchHelper(component, event, getInputkeyWord);
        }
        else {
            component.set("v.listOfSearchRecords", null);
            component.set("v.showNoResultsMessage", false);
            var forclose = component.find("searchRes1");
            $A.util.addClass(forclose, 'slds-is-close');
            $A.util.removeClass(forclose, 'slds-is-open');
        }
    },

    // function for clear the Record Selaction
    clear: function (component, event, helper) {
        var selectedPillId = event.getSource().get("v.name");
        var listSelectedIds = component.get("v.value");
        var AllPillsList = component.get("v.lstSelectedRecords");
        var AllPillsIconList = component.get("v.lstSelectedRecordsIcon");
        for (var i = 0; i < AllPillsList.length; i++) {
            if (AllPillsList[i].Id == selectedPillId) {
                AllPillsList.splice(i, 1);
                AllPillsIconList.splice(i, 1);
                component.set("v.lstSelectedRecords", AllPillsList);
                component.set("v.lstSelectedRecordsIcon", AllPillsIconList);
            }
        }
        for (var j = 0; j < listSelectedIds.length; j++) {
            if (listSelectedIds[j] == selectedPillId) {
                listSelectedIds.splice(j, 1);
                component.set("v.value", listSelectedIds);
            }
        }

        if (AllPillsList.length == 0) {
            var forclose = component.find("lookup-pill1");
            $A.util.removeClass(forclose, 'relatedborder');
        }
        if (AllPillsList.length < 50) {
            component.set("v.maxLimit", false);
        }
        if (AllPillsList.length < 13) {
            component.set("v.tabindex", "0");
            var dem = component.find("dem");
            $A.util.removeClass(dem, 'disabledbutton');
            component.set("v.maxLimitRA", false);
        }
        component.set("v.SearchKeyWord", "");
        component.set("v.listOfSearchRecords", null);
        component.set("v.showNoResultsMessage", false);
    },

    // This function call when the end User Select any record from the result list.
    handleComponentEvent: function (component, event, helper) {
        component.set("v.SearchKeyWord", "");
        // get the selected object record from the COMPONENT event
        var listSelectedItems = component.get("v.lstSelectedRecords");
        var listSelectedIds = component.get("v.value");
        var selectedRecordFromEvent = event.getParam("recordByEvent");
        listSelectedItems.push(selectedRecordFromEvent);
        listSelectedIds.push(selectedRecordFromEvent['Id']);
        component.set("v.lstSelectedRecords", listSelectedItems);
        component.set("v.value", listSelectedIds);
        // get the selected object record icon from the COMPONENT event
        var listSelectedItemsIcon = component.get("v.lstSelectedRecordsIcon");
        var selectedRecordIconGetFromEvent = event.getParam("recordIconByEvent");
        listSelectedItemsIcon.push(selectedRecordIconGetFromEvent);
        component.set("v.lstSelectedRecordsIcon", listSelectedItemsIcon);
        helper.getListOfSelectedRecords(component, event, helper);
    },

    // object is selected from the object dropdown is clicked
    getSelectedObject: function (component, event, helper) {
        var selectedItem = event.currentTarget;
        component.set("v.IconName", selectedItem.dataset.icon);
        component.set("v.objectPlaceholder", selectedItem.id);
        component.set("v.objectAPIName", selectedItem.dataset.record);
        component.set("v.objectLabel", selectedItem.dataset.label);
        component.set("v.isCreatable", selectedItem.dataset.createable);
        var objs = component.find("objectLst");
        $A.util.addClass(objs, 'slds-is-close');
        $A.util.removeClass(objs, 'slds-is-open');
    },

    // object dropdown is clicked
    showobjects: function (component, event, helper) {
        var objs = component.find("objectLst");
        $A.util.toggleClass(objs, "slds-is-open");
        var forclose = component.find("searchRes1");
        $A.util.addClass(forclose, 'slds-is-close');
        $A.util.removeClass(forclose, 'slds-is-open');
    },

    //START Search record changes
    showSearchPopup: function (component, event, helper) {
        helper.searchPopupHelper(component, event, helper);
    },

    //Method when record is selected from the search popup
    getSelectedRecordName: function (component, event, helper) {
        var action = event.getParam('action');
        var selectedRows = event.getParam('row');
        if (action.name == "edit") {
            var recordAccess = component.get("c.checkEditAccess");
            recordAccess.setParams({
                "recordId": selectedRows.Id
            });
            recordAccess.setCallback(this, function (response) {
                var state = response.getState();
                if (response.getReturnValue()) {
                    component.set("v.showEditError", false);
                    component.set("v.recordId", selectedRows.Id);
                    component.set("v.recordName", selectedRows.Name);
                    component.set("v.editPopup", true);
                } else {
                    component.set("v.showEditError", true);
                }
            });
            $A.enqueueAction(recordAccess);
        }
        else if (action.name == "delete") {
            component.set("v.showDeleteTask", true);
            component.set("v.recordId", selectedRows.Id);
        } else {
            var listSelectedItems = component.get("v.lstSelectedRecords");
            var listSelectedIds = component.get("v.value");
            listSelectedItems.push({ 'Id': selectedRows['Id'], 'Name': selectedRows['Name'] });
            listSelectedIds.push(selectedRows['Id']);
            component.set("v.lstSelectedRecords", listSelectedItems);
            component.set("v.value", listSelectedIds);
            var listSelectedItemsIcon = component.get("v.lstSelectedRecordsIcon");
            var selectedRecordIcon = component.get("v.IconName");
            listSelectedItemsIcon.push(selectedRecordIcon);
            component.set("v.lstSelectedRecordsIcon", listSelectedItemsIcon);
            helper.getListOfSelectedRecords(component, event, helper);
            component.set("v.SearchKeyWord", '');
            component.set('v.searchPopup', false);
        }
    },

    // Method to Save Current record
    saveEditPopup: function (component, event, helper) {
        component.find("editPopup").get("e.recordSave").fire();
        component.set("v.searchPopup", false);
        helper.searchPopupHelper(component, event, helper);
        component.set("v.searchPopup", true);
        component.set("v.editPopup", false);
    },

    // Method to close edit modal
    closeEditPopup: function (component, event, helper) {
        component.set("v.editPopup", false);
    },

    // Method to delete selected record
    deleteRecord: function (component, event, helper) {
        var selectedRecordId = component.get("v.recordId");
        // condition for not to delete the current record
        if (component.get("v.parentRecordId") != '' && component.get("v.parentRecordId") == selectedRecordId) {
            component.set("v.showDeleteErrorMsg", "There's a problem saving this record. You might not have permission to edit it, or it might have been deleted or archived. Contact your administrator for help.");
            component.set("v.showDeleteError", true);
            component.set("v.showDeleteTask", false);
        }
        else {
            var deleteRecord = component.get("c.deleteSelectedRecord");
            deleteRecord.setCallback(this, function (response) {
                var state = response.getState();
                if (state === "SUCCESS") {
                    component.set("v.showDeleteTask", false);
                    helper.searchPopupHelper(component, event, helper);
                } else {
                    var errors = response.getError();
                    if (errors) {
                        if (errors[0] && errors[0].message) {
                            var errorMsg = errors[0].message;
                            if (errorMsg.includes("Script-thrown")) {
                                component.set("v.showDeleteErrorMsg", "There's a problem saving this record. You might not have permission to edit it, or it might have been deleted or archived. Contact your administrator for help.");
                            } else {
                                component.set("v.showDeleteErrorMsg", errorMsg);
                            }
                        }
                    } else {
                        console.log("Unknown error");
                        component.set("v.showDeleteErrorMsg", "There's a problem saving this record. You might not have permission to edit it, or it might have been deleted or archived. Contact your administrator for help.");
                    }
                    component.set("v.showDeleteTask", false);
                    component.set("v.showDeleteError", true);
                }
            });
            deleteRecord.setParams({
                recId: selectedRecordId
            });
            $A.enqueueAction(deleteRecord);
        }
    },

    // Method to Hide Search popup
    hideSearchPopup: function (component, event, helper) {
        component.set("v.SearchKeyWord", '');
        component.set('v.searchPopup', false);
    },

    // Method to create new record
    showNewPopup: function (component, event, helper) {
        var objApi = component.get("v.objectAPIName");
        var objName = component.get("v.objectLabel");
        var tempurl = window.location.href.split('.com');
        var url = tempurl[0] + '.com/one/one.app#/home?c__objectName=' + objName + '&c__objectApi=' + objApi;
        window.open(url, "_blank");
    },

    //Method to close delete models
    closeModel: function (component, event, helper) {
        component.set("v.showDeleteTask", false);
        component.set("v.showEditError", false);
        component.set("v.showDeleteError", false);
    },

    //Method to update column sorting
    updateColumnSorting: function (cmp, event, helper) {
        var fieldName = event.getParam('fieldName');
        var sortDirection = event.getParam('sortDirection');
        cmp.set("v.sortedBy", fieldName);
        cmp.set("v.sortedDirection", sortDirection);
        helper.sortData(cmp, fieldName, sortDirection);
    },

    tabin: function (cmp, event, helper) {
        document.getElementById("firstInput2").focus();
    },
    tabout: function (cmp, event, helper) {
        document.getElementById("lastInput2").focus();
    },
})