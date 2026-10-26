/*
    ** Project: 		ActivityAssociation Version 2.0
    ** Created Date:	30-April-2018
    ** Module: 			Custom Multiple Lookup
    ** Controller: 		CustomMultipleLookupHelper
    ** Description:		Client side helper Custom Multiple Lookup component and controller
    ** Developer: 		Rohit Bisht
    ** Last Modified: 	Rohit Bisht (18-May-2018)
*/
({
    // helper to get the searched result from the database
    searchHelper: function (component, event, getInputkeyWord) {
        $A.util.removeClass(component.find("mySpinner"), "slds-hide");
        // call the apex class method 
        var action = component.get("c.fetchLookUpValues");
        // set param to method  
        action.setParams({
            'searchKeyWord': getInputkeyWord,
            'ObjectName': component.get("v.objectAPIName"),
            'ExcludeitemsList': component.get("v.lstSelectedRecords")
        });
        // set a callBack    
        action.setCallback(this, function (response) {
            var state = response.getState();
            var storeResponse = response.getReturnValue();
            if (state === "SUCCESS") {
                component.set("v.listOfSearchRecords", storeResponse);
                component.set("v.showNoResultsMessage", true);
            } else if (state === "ERROR") {
                var errors = storeResponse.getError();
                if (errors) {
                    component.set("v.errorMessage", errors[0].message);
                }
            }
            $A.util.addClass(component.find("mySpinner"), "slds-hide");
        });
        // enqueue the Action  
        $A.enqueueAction(action);
    },

    // common method to show the selected records in the pill container
    getListOfSelectedRecords: function (component, event, helper) {
        var listSelectedItems = component.get("v.lstSelectedRecords");
        var listSelectedItemsIcon = component.get("v.lstSelectedRecordsIcon");
        if (component.find("demo").length != undefined) {
            for (var i = 0; i < component.find("demo").length; i++) {
                for (var j = i; j < listSelectedItemsIcon.length; j++) {
                    component.find("demo")[i].set("v.iconName", listSelectedItemsIcon[j]);
                    break;
                }
            }
        }
        else {
            component.find("demo").set("v.iconName", listSelectedItemsIcon[0]);
        }

        //added isevent check  for Event Attendees as upto 50 Attendees are allowed so it's a diff. case. Added By Shashank
        if (listSelectedItems.length == 50 && (component.get("v.multiContact") == true || component.get("v.isevent") == true)) {
            component.set("v.maxLimit", true);
        }
        if (listSelectedItems.length == 13 && (component.get("v.multiContact") == false && component.get("v.isevent") == false)) {
            var dem = component.find("dem");
            $A.util.addClass(dem, 'disabledbutton');
            component.set("v.tabindex", "-1");
            component.set("v.maxLimitRA", true);
        }
        var forclose = component.find("lookup-pill1");
        $A.util.addClass(forclose, 'slds-show');
        $A.util.removeClass(forclose, 'slds-hide');
        $A.util.addClass(forclose, 'relatedborder');
        var forclose1 = component.find("searchRes1");
        $A.util.addClass(forclose1, 'slds-is-close');
        $A.util.removeClass(forclose1, 'slds-is-open');
    },

    // method to get the parent record selected in the lookup when new task is created
    getParentRecord: function (component, event, helper) {
        $A.util.removeClass(component.find("mySpinner"), "slds-hide");
        var preRecId = component.get("v.currentRecordId").split(",");
        var preSelectedRecord = component.get("c.getParentRecord");
        preSelectedRecord.setParams({
            recId: preRecId[0],
            objectName: preRecId[1]
        });
        preSelectedRecord.setCallback(this, function (response) {
            var state = response.getState();
            var result = response.getReturnValue();
            if (state === "SUCCESS") {
                var listSelectedItems = component.get("v.lstSelectedRecords");
                var listSelectedIds = component.get("v.value");
                listSelectedItems.push(result);
                listSelectedIds.push(result['Id']);
                component.set("v.lstSelectedRecords", listSelectedItems);
                component.set("v.value", listSelectedIds);
                var listSelectedItemsIcon = component.get("v.lstSelectedRecordsIcon");
                var selectedRecordIcon = '';
                if (preRecId[1].toLowerCase() != "contact") {
                    var tempList = component.get("v.lstObjects");
                    for (var x in tempList) {
                        if (tempList[x].objectName == preRecId[1]) {
                            selectedRecordIcon = tempList[x].IconName;
                        }
                    }
                }
                else {
                    selectedRecordIcon = component.get("v.IconName");
                }
                listSelectedItemsIcon.push(selectedRecordIcon);
                component.set("v.lstSelectedRecordsIcon", listSelectedItemsIcon);
                if (component.get("v.readonly") == true) {
                    var recordNames = '';
                    recordNames = result['Name'];
                    component.set("v.readonlyNames", recordNames);
                } else {
                    this.getListOfSelectedRecords(component, event, helper);
                }
                //console.log('listSelectedItems ' + JSON.stringify(listSelectedItems) + '--Icons ' + JSON.stringify(listSelectedItemsIcon));
            }
            else if (state === "ERROR") {
                var errors = result.getError();
                if (errors) {
                    component.set("v.errorMessage", errors[0].message);
                }
            }
            $A.util.addClass(component.find("mySpinner"), "slds-hide");
        });
        $A.enqueueAction(preSelectedRecord);
    },

    // method to get the parent record contacts selected in the lookup when task is edited
    getRelConRecords: function (component, event, helper, allConIds) {
        var listSelectedItems = component.get("v.lstSelectedRecords");
        var listSelectedItemsIcon = component.get("v.lstSelectedRecordsIcon");
        for (var i = 0; i < allConIds.length; i++) {
            var singleRecDetail = allConIds[i].split("¤");
            listSelectedItems.push({ Id: singleRecDetail[0], Name: singleRecDetail[1] });
            var selectedRecordIcon = component.get("v.IconName");
            listSelectedItemsIcon.push(selectedRecordIcon);
        }
        component.set("v.lstSelectedRecords", listSelectedItems);
        component.set("v.lstSelectedRecordsIcon", listSelectedItemsIcon);
        if (component.get("v.readonly") == true) {
            var recordNames = '';
            var primaryContactName = allConIds[0].split("¤");
            if (allConIds.length > 1) {
                var noOfSecContacts = allConIds.length - 1;
                recordNames = primaryContactName[1] + '+' + noOfSecContacts;
            } else {
                recordNames = primaryContactName[1];
            }
            component.set("v.readonlyNames", recordNames);
        } else {
            this.getListOfSelectedRecords(component, event, helper);
        }
    },

    // method to get the parent record associations selected in the lookup when task is edited
    getRelAssoRecords: function (component, event, helper, relAssoIds) {
        $A.util.removeClass(component.find("mySpinner"), "slds-hide");
        var raRecords = relAssoIds.toString();
        var action = component.get("c.getRelAssoRecords");
        action.setParams({
            recIds: raRecords,
        });
        action.setCallback(this, function (response) {
            var state = response.getState();
            var result = response.getReturnValue();
            if (state === "SUCCESS") {
                console.log('result' + JSON.stringify(result));
                if (result.length > 0) {
                    var listSelectedItems = component.get("v.lstSelectedRecords");
                    listSelectedItems = listSelectedItems != undefined ? listSelectedItems : [];
                    console.log('listSelectedItems' + JSON.stringify(listSelectedItems));
                    var listSelectedItemsIcon = component.get("v.lstSelectedRecordsIcon");
                    for (var i = 0; i < result.length; i++) {
                        if (listSelectedItems.length == 0 || listSelectedItems.findIndex(val => val.Id == result[i].recordDetail.Id) == -1) {
                            listSelectedItems.push(result[i].recordDetail);
                            var tempList = component.get("v.lstObjects");
                            for (var x in tempList) {
                                if (tempList[x].objectName == result[i].objectName) {
                                    listSelectedItemsIcon.push(tempList[x].IconName);
                                }
                            }
                        }
                    }
                    component.set("v.lstSelectedRecords", listSelectedItems);
                    component.set("v.lstSelectedRecordsIcon", listSelectedItemsIcon);
                    // console.log('listSelectedItems ' + JSON.stringify(listSelectedItems) + '--Icons ' + JSON.stringify(listSelectedItemsIcon));
                    this.getListOfSelectedRecords(component, event, helper);
                }
            } else if (state === "ERROR") {
                var errors = result.getError();
                if (errors) {
                    component.set("v.errorMessage", errors[0].message);
                }
            }
            $A.util.addClass(component.find("mySpinner"), "slds-hide");
        });
        $A.enqueueAction(action);
    },

    // method to get the searched records and display in the datatable
    searchPopupHelper: function (component, event, helper) {
        $A.util.removeClass(component.find("mySpinner"), "slds-hide");
        var getSearchRecords = component.get("c.getSearchResults");
        getSearchRecords.setParams({
            searchString: component.get("v.SearchKeyWord"),
            objectName: component.get("v.objectAPIName"),
            ExcludeitemsList: component.get("v.lstSelectedRecords")
        });
        getSearchRecords.setCallback(this, function (response) {
            var state = response.getState();
            var result = response.getReturnValue();
            if (state === "SUCCESS") {
                if (result != null) {
                    component.set('v.mydata', JSON.parse(result['listSearchRecords']));
                    component.set('v.mycolumns', JSON.parse(result['searchColumns']));
                    component.set('v.searchPopup', true);
                }
            } else if (state === "ERROR") {
                var errors = result.getError();
                if (errors) {
                    component.set("v.errorMessage", errors[0].message);
                }
            }
            $A.util.addClass(component.find("mySpinner"), "slds-hide");
        });

        $A.enqueueAction(getSearchRecords);
        //END changes for search functionality
    },

    // method to sort the data in the datatable
    sortData: function (cmp, fieldName, sortDirection) {
        var data = cmp.get("v.mydata");
        var reverse = sortDirection !== 'asc';
        data.sort(this.sortBy(fieldName, reverse))
        document.getElementById("removefocus").blur();
        document.getElementById("setFocus").focus();
        cmp.set("v.mydata", data);
    },

    // method to sort the direction in the datatable
    sortBy: function (field, reverse, primer) {
        var key = primer ?
            function (x) { return primer(x[field]) } :
            function (x) { return x[field] };
        reverse = !reverse ? 1 : -1;
        return function (a, b) {
            return a = key(a), b = key(b), reverse * ((a > b) - (b > a));
        }
    },

})