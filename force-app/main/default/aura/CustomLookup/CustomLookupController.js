/*
    ** Project: 		ActivityAssociation Version 2.0
    ** Created Date:	29-April-2018
    ** Module: 			Custum Lookup
    ** Controller: 		CustumLookupController
    ** Description:		Client side controller for Custum Lookup component
    ** Developer: 		Rohit Bisht
    ** Last Modified: 	Rohit Bisht (16-May-2018)
*/
({
    //method calls onload of this component
    doInit: function (component, event, helper) {
        component.set("v.SearchKeyWord", "");
        component.set("v.errorMessage", '');
        let device = $A.get("$Browser.formFactor");
        let isPhone = $A.get("$Browser.isPhone");
        let isPhoneDevice = isPhone && device == 'PHONE';
        component.set("v.isPhone", isPhoneDevice);
        //added by shashank for bug #00029465
        let uniqueId = parseInt(Math.random()*70000+Math.random()*1000+Math.random()*100+Math.random()*10);
        component.set("v.uniqueId",uniqueId);
        if (component.get("v.objectAPIName") != '' && component.get("v.objectAPIName").toLowerCase() != "dummyobj"
            && component.get("v.objectAPIName").toLowerCase() != "subjectcombobox") {
            var getObject = component.get("c.getObjectDetails");
            getObject.setParams({
                objName: component.get("v.objectAPIName")
            });
            getObject.setCallback(this, function (response) {
                var state = response.getState();
                var responseValue = response.getReturnValue();
                if (state === "SUCCESS") {
                    component.set("v.objectDetails", responseValue);
                    component.set("v.objectAPIName", responseValue.objectName);
                    component.set("v.isCreatable", responseValue.isCreateableAccess);
                } else if (state === "ERROR") {
                    var errors = responseValue.getError();
                    if (errors) {
                        component.set("v.errorMessage", errors[0].message);
                    }
                }
            });
            $A.enqueueAction(getObject);
        }
        
        if (component.get("v.currentRecordId") != '' && component.get("v.currentRecordId") != undefined) {
            helper.getParentRecord(component, event, helper);
        }
        
        if (component.get("v.objectAPIName").toLowerCase() == "user" && component.get("v.fieldName").toLowerCase() == "ownerid" && component.get("v.value") == '') {
            var recordDetail = component.get("c.getRecordDetails");
            recordDetail.setParams({
                recId: '',
                ObjName: ''
            });
            recordDetail.setCallback(this, function (response) {
                var state = response.getState();
                var responseValue = response.getReturnValue();
                if (state === "SUCCESS") {
                    component.set("v.selectedRecord", responseValue);
                    component.set("v.value", responseValue['Id']);
                    var forclose = component.find("lookup-pill");
                    component.set("v.sldsDynamicClass", "slds-show");
                    var lookUpTarget = component.find("lookupField");
                    $A.util.addClass(lookUpTarget, 'slds-hide');
                    $A.util.removeClass(lookUpTarget, 'slds-show');
                } else if (state === "ERROR") {
                    var errors = responseValue.getError();
                    if (errors) {
                        component.set("v.errorMessage", errors[0].message);
                    }
                }
            });
            $A.enqueueAction(recordDetail);
        }
        else if (component.get("v.objectAPIName").toLowerCase() != "dummyobj"
                 && component.get("v.objectAPIName").toLowerCase() != "subjectcombobox"
                 && component.get("v.value") != '') {
            var recordDetail = component.get("c.getRecordDetails");
            recordDetail.setParams({
                recId: component.get("v.value"),
                ObjName: component.get("v.objectAPIName")
            });
            recordDetail.setCallback(this, function (response) {
                var state = response.getState();
                var responseValue = response.getReturnValue();
                if (state === "SUCCESS") {
                    component.set("v.selectedRecord", responseValue);
                    component.set("v.value", responseValue['Id']);
                    var forclose = component.find("lookup-pill");
                    component.set("v.sldsDynamicClass", "slds-show");
                    var lookUpTarget = component.find("lookupField");
                    $A.util.addClass(lookUpTarget, 'slds-hide');
                    $A.util.removeClass(lookUpTarget, 'slds-show');
                } else if (state === "ERROR") {
                    var errors = responseValue.getError();
                    if (errors) {
                        component.set("v.errorMessage", errors[0].message);
                    }
                }
            });
            $A.enqueueAction(recordDetail);
        }
        
        $(document).mousedown(function (e) {
            //added by shashank for bug #00029465
            //added uniqueId concept for unique Id's as JQuery gets conflict with redundant component with same id By Shashank
            let uniqueId = component.get("v.uniqueId");
            if(uniqueId){
                var fldName = component.get("v.fieldName");
                var container = $("#" + fldName+uniqueId);
                if (container != '') {
                    // if the target of the click isn't the container nor a descendant of the container
                    if (!container.is(e.target) && container.has(e.target).length === 0 && container.css('display') == "block") {
                        component.set("v.listOfSearchRecords", null);
                        component.set("v.showNoResultsMessage", false);
                        var forclose = component.find("searchRes");
                        $A.util.addClass(forclose, 'slds-is-close');
                        $A.util.removeClass(forclose, 'slds-is-open');
                    }
                }
            }
        });
    },
    
    //Get Default 5 Records order by last viewed DESC 
    onfocus: function (component, event, helper) {
        if (component.get("v.SubjectValues").length > 0) {
            var getInputkeyWord = component.get("v.value");
            if (getInputkeyWord != '') {
                helper.searchHelper(component, event, getInputkeyWord);
                if (component.get("v.tempSubjectValues") == '') {
                    var forClose = component.find("searchRes");
                    $A.util.addClass(forClose, 'slds-is-close');
                    $A.util.removeClass(forClose, 'slds-is-open');
                } else {
                    var forOpen = component.find("searchRes");
                    $A.util.addClass(forOpen, 'slds-is-open');
                    $A.util.removeClass(forOpen, 'slds-is-close');
                }
            }
            else {
                component.set("v.tempSubjectValues", component.get("v.SubjectValues"));
                var forOpen = component.find("searchRes");
                $A.util.addClass(forOpen, 'slds-is-open');
                $A.util.removeClass(forOpen, 'slds-is-close');
            }
        } else {
            $A.util.addClass(component.find("mySpinner"), "slds-show");
            var forOpen = component.find("searchRes");
            $A.util.addClass(forOpen, 'slds-is-open');
            $A.util.removeClass(forOpen, 'slds-is-close');
            var getInputkeyWord = component.get("v.SearchKeyWord");
            helper.searchHelper(component, event, getInputkeyWord);
        }
    },
    
    //Get Records based on input
    keyPressController: function (component, event, helper) {
        // get the search Input keyword
        if (component.get("v.isSubjectCombobox") == false) {
            var getInputkeyWord = component.get("v.SearchKeyWord");
        }
        else {
            var getInputkeyWord = component.get("v.value");
        }
        
        // check if getInputKeyWord size id more then 0 then open the lookup result List and  
        if (getInputkeyWord.length > 0 && component.get("v.isSubjectCombobox") == true) {
            helper.searchHelper(component, event, getInputkeyWord);
            if (component.get("v.tempSubjectValues") == '') {
                var forClose = component.find("searchRes");
                $A.util.addClass(forClose, 'slds-is-close');
                $A.util.removeClass(forClose, 'slds-is-open');
            } else {
                var forOpen = component.find("searchRes");
                $A.util.addClass(forOpen, 'slds-is-open');
                $A.util.removeClass(forOpen, 'slds-is-close');
            }
        }
        else if (getInputkeyWord.length > 0 && component.get("v.isSubjectCombobox") == false) {
            var forOpen = component.find("searchRes");
            $A.util.addClass(forOpen, 'slds-is-open');
            $A.util.removeClass(forOpen, 'slds-is-close');
            helper.searchHelper(component, event, getInputkeyWord);
        }
            else {
                component.set("v.listOfSearchRecords", null);
                component.set("v.showNoResultsMessage", false);
                var forclose = component.find("searchRes");
                $A.util.addClass(forclose, 'slds-is-close');
                $A.util.removeClass(forclose, 'slds-is-open');
            }
    },
    
    // function for clear the Record Selaction 
    clear: function (component, event, heplper) {
        var pillTarget = component.find("lookup-pill");
        var lookUpTarget = component.find("lookupField");
        component.set("v.sldsDynamicClass", "slds-hide");
        $A.util.addClass(lookUpTarget, 'slds-show');
        $A.util.removeClass(lookUpTarget, 'slds-hide');
        component.set("v.SearchKeyWord", "");
        component.set("v.listOfSearchRecords", null);
        component.set("v.showNoResultsMessage", false);
        component.set("v.selectedRecord", {});
        component.set("v.value", '');
        //Added by Shashank for Owner Change Scenario
        if (component.get('v.fieldName') == 'OwnerId') {
            var compEvent = component.getEvent("selectedOwnerEvent");
            compEvent.setParams({ "recordByEvent": {} });
            compEvent.fire();
        }
    },
    
    // This function call when the end User Select any record from the result list.   
    handleComponentEvent: function (component, event, helper) {
        var selectedRecordGetFromEvent = event.getParam("recordByEvent");
        component.set("v.selectedRecord", selectedRecordGetFromEvent);
        component.set("v.value", selectedRecordGetFromEvent['Id']);
        var forclose = component.find("lookup-pill");
        component.set("v.sldsDynamicClass", "slds-show");
        var forclose = component.find("searchRes");
        $A.util.addClass(forclose, 'slds-is-close');
        $A.util.removeClass(forclose, 'slds-is-open');
        var lookUpTarget = component.find("lookupField");
        $A.util.addClass(lookUpTarget, 'slds-hide');
        $A.util.removeClass(lookUpTarget, 'slds-show');
        //Added by Shashank for Owner Change Scenario
        if (component.get('v.fieldName') == 'OwnerId') {
            var getSelectRecord = selectedRecordGetFromEvent;
            var getSelectRecordIcon = component.get("v.objectDetails")[0].IconName;
            var compEvent = component.getEvent("selectedOwnerEvent");
            compEvent.setParams({ "recordByEvent": getSelectRecord });
            compEvent.setParams({ "recordIconByEvent": getSelectRecordIcon });
            compEvent.fire();
        }
    },
    
    //Method to show Search Popup
    showSearchPopup: function (component, event, helper) {
        helper.searchPopupHelper(component, event, helper);
    },
    
    // Method to hide Search Popup
    hideSearchPopup: function (component, event, helper) {
        component.set("v.SearchKeyWord", '');
        component.set('v.searchPopup', false);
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
            component.set("v.selectedRecord", selectedRows);
            component.set("v.value", selectedRows['Id']);
            component.set("v.SearchKeyWord", '');
            component.set('v.searchPopup', false);
            var forclose = component.find("lookup-pill");
            component.set("v.sldsDynamicClass", "slds-show");
            var forclose = component.find("searchRes");
            $A.util.addClass(forclose, 'slds-is-close');
            $A.util.removeClass(forclose, 'slds-is-open');
            var lookUpTarget = component.find("lookupField");
            $A.util.addClass(lookUpTarget, 'slds-hide');
            $A.util.removeClass(lookUpTarget, 'slds-show');
        }
    },
    
    // Method to create new record
    showNewPopup: function (component, event, helper) {
        var objApi = component.get("v.objectAPIName");
        var objName = component.get("v.objectDetails")[0].objectLabel;
        var tempurl = window.location.href.split('.com');
        var url = tempurl[0] + '.com/one/one.app#/home?c__objectName=' + objName + '&c__objectApi=' + objApi;
        window.open(url, "_blank");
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
    
    //Method to close delete modals
    closeModel: function (component, event, helper) {
        // for Hide/Close Model,set the "isOpen" attribute to "False"
        component.set("v.showDeleteTask", false);
        component.set("v.showDeleteError", false);
        component.set("v.showEditError", false);
    },
    
    //Method to update column sorting
    updateColumnSorting: function (cmp, event, helper) {
        var fieldName = event.getParam('fieldName');
        var sortDirection = event.getParam('sortDirection');
        cmp.set("v.sortedBy", fieldName);
        cmp.set("v.sortedDirection", sortDirection);
        helper.sortData(cmp, fieldName, sortDirection);
    },
    
    //Method to select record from dropdown for subject field
    selectRecord: function (cmp, event, helper) {
        var currentVal = event.currentTarget.dataset.value;
        cmp.set("v.value", currentVal);
        var forclose = cmp.find("searchRes");
        $A.util.addClass(forclose, 'slds-is-close');
        $A.util.removeClass(forclose, 'slds-is-open');
    },
    
    tabin: function (cmp, event, helper) {
        document.getElementById("firstInput2").focus();
    },
    tabout: function (cmp, event, helper) {
        document.getElementById("lastInput2").focus();
    },
})