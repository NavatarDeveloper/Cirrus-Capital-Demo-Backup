/*
    ** Project: 		ActivityAssociation Version 2.0
    ** Created Date:	29-April-2018
    ** Module: 			Custum Lookup
    ** Controller: 		CustumLookupHelper
    ** Description:		Client side helper Custum Lookup component and controller
    ** Developer: 		Rohit Bisht
    ** Last Modified: 	Rohit Bisht (18-May-2018)
*/
({
    //Method to search the record on the basis of input keyword
    searchHelper: function (component, event, getInputkeyWord) {
        if (component.get("v.SubjectValues").length > 0) {
            var mainSubjectArr = component.get("v.SubjectValues");
            var tempArr = [];
            for (var i = 0; i < mainSubjectArr.length; i++) {
                if (mainSubjectArr[i].toLowerCase().includes(getInputkeyWord.toLowerCase())) {
                    tempArr.push(mainSubjectArr[i]);
                }
            }
            component.set("v.tempSubjectValues", tempArr);
        } else {
            $A.util.removeClass(component.find("mySpinner"), "slds-hide");
            // call the apex class method 
            var action = component.get("c.fetchLookUpValues");
            // set param to method  
            action.setParams({
                'searchKeyWord': getInputkeyWord,
                'ObjectName': component.get("v.objectAPIName"),
                'ExcludeitemsList': null
            });
            // set a callBack    
            action.setCallback(this, function (response) {
                $A.util.addClass(component.find("mySpinner"), "slds-hide");
                var state = response.getState();
                var storeResponse = response.getReturnValue();
                if (state === "SUCCESS") {
                    component.set("v.listOfSearchRecords", storeResponse);
                    component.set("v.showNoResultsMessage", true);
                }
                else if (state === "ERROR") {
                    var errors = storeResponse.getError();
                    if (errors) {
                        component.set("v.errorMessage", errors[0].message);
                    }
                }
                $A.util.addClass(component.find("mySpinner"), "slds-hide");
            });
            $A.enqueueAction(action);
        }
    },

    //Method to show parent record to be pre filled in the lookup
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
                component.set("v.selectedRecord", result);
                component.set("v.value", result['Id']);
                var forclose = component.find("lookup-pill");
                component.set("v.sldsDynamicClass", "slds-show");
                var forclose = component.find("searchRes");
                $A.util.addClass(forclose, 'slds-is-close');
                $A.util.removeClass(forclose, 'slds-is-open');
                var lookUpTarget = component.find("lookupField");
                $A.util.addClass(lookUpTarget, 'slds-hide');
                $A.util.removeClass(lookUpTarget, 'slds-show');
            } else if (state === "ERROR") {
                var errors = result.getError();
                if (errors) {
                    component.set("v.errorMessage", errors[0].message);
                }
            }
            $A.util.addClass(component.find("mySpinner"), "slds-hide");
        });
        $A.enqueueAction(preSelectedRecord);
    },

    // method to get the searched records and display in the datatable
    searchPopupHelper: function (component, event, helper) {
        $A.util.removeClass(component.find("mySpinner"), "slds-hide");

        var getSearchRecords = component.get("c.getSearchResults");
        getSearchRecords.setParams({
            searchString: component.get("v.SearchKeyWord"),
            objectName: component.get("v.objectAPIName")
        });
        getSearchRecords.setCallback(this, function (response) {
            var state = response.getState();
            var result = response.getReturnValue();
            if (state === "SUCCESS") {
                //   console.log('Table Wrapper ' + JSON.stringify(result));
                if (result != null) {
                    component.set('v.mydata', JSON.parse(result['listSearchRecords']));
                    component.set('v.mycolumns', JSON.parse(result['searchColumns']));
                    component.set('v.searchPopup', true);
                }
            }
            else if (state === "ERROR") {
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