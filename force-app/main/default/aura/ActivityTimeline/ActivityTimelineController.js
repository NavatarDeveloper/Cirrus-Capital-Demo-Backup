/*
    ** Project: 		ActivityAssociation Version 2.0
    ** Created Date:	13-April-2018
    ** Module: 			Activity Timeline
    ** Controller: 		ActivityTimelineControlleronGroupingHeaderClick
    ** Description:		Client side controller for timeline component
    ** Developer: 		Akash Punera
    ** Last Modified: 	Akash Punera (16-May-2018)
*/
({
    //Added by shashank for bug # 00029485 by shashank
    handleTouchMove: function (component, event, helper) {
        let preventScroll = false;
        if (component.get("v.isPhoneDevice")) {
            if (!preventScroll) {
                preventScroll = true;
                setTimeout(function () {
                    preventScroll = false;
                }, 100);
                helper.lazyLoadHelper(component, event);
            }
        }
    },
    //Method called on load of timeline component
    doInit: function (component, event, helper) {
        let device = $A.get("$Browser.formFactor");
        let isPhone = $A.get("$Browser.isPhone");
        let isPhoneDevice = isPhone && device == 'PHONE';
        component.set("v.isPhoneDevice", isPhoneDevice);
        
        let preventScroll = false;
        if (!component.get("v.isPhoneDevice")) {
            window.onscroll = function () {
                if (!preventScroll) {
                    preventScroll = true;
                    setTimeout(function () {
                        preventScroll = false;
                    }, 100);
                    helper.lazyLoadHelper(component, event);
                }
            };
        }


        //Added by Shashank for Salesforce1
        if (component.get("v.pageReference")) {
            var pageRef = component.get("v.pageReference");
            if (pageRef.state) {
                component.set("v.recordId", pageRef.state.c__recordId);
            }
        }
        //Changes end by Shashank

        //to detect if mozilla browser is opened
        if (navigator.userAgent.toLowerCase().indexOf('chrome') == -1) {
            component.set("v.isFirefox", true);
        }
        //Call onInitHelper function to initialize past and open activities list for lightning attributes.
        helper.onInitHelper(component, event, helper);
    },

    //Method called on click of more steps button
    showMoreOpenActivities: function (component, event, helper) {
        helper.showMore(component, event, helper);
    },

    //Method called on click of show more past activities menu items
    showMorePastActivities: function (component, event, helper) {
        helper.showMoreHistory(component, event, helper);
    },

    //Method called on click of show more past activities
    showMoreOnClick: function (component, event, helper) {
        component.set("v.maxScrollatOnce", 0);
        helper.showMoreOnButtonClick(component, event, helper);
    },

    //Method called on click of refresh button
    refreshTimeline: function (component, event, helper) {
        helper.refreshHelper(component, event, helper);
    },

    //Method called on click of complete status checkbox
    checkAndUpdateStatus: function (component, event, helper) {
        helper.updateTaskStatus(component, event, helper);
    },

    //Method called on click save button on status popup
    /* updateStatus: function (component, event, helper) {
        helper.updateTask(component, event, helper);
    },*/

    //Method to close all models
    closeModel: function (component, event, helper) {
        // for Hide/Close Model,set the "isOpen" attribute to "False"
        component.set("v.showDeleteTask", false);
        component.set("v.showDeleteError", false);
        component.set("v.showEditError", false);
        component.set("v.showViewError", false);
    },

    //method to close status selection popup and uncheck event checked for completion
    /* closeModelAndUncheck: function (component, event, helper) {
        helper.handleStatusPopupRedirect(component,event,helper,false);
        helper.closeModelAndUncheck(component,event,helper);
    },*/

    //Delete record on click of delete button
    deleteRecord: function (component, event, helper) {
        var recordId = component.get("v.recordIdForAction");
        var deleteAction = component.get("c.deleteRecordFromCtrl");
        deleteAction.setParams({
            "recordId": recordId
        });
        deleteAction.setCallback(this, function (response) {
            var objectType = component.get("v.objectType");
            if (!objectType) {
                objectType = component.get("v.taskLabel");
            }
            var state = response.getState();
            if (state === "SUCCESS") {
                component.set("v.showDeleteTask", false);
                helper.showToast(objectType + " was deleted.", "", "success", "");
                helper.refreshHelper(component, event, helper);
            } else {
                component.set("v.showDeleteTask", false);
                component.set("v.showDeleteError", true);
            }
        });

        $A.enqueueAction(deleteAction);
    },

    //handle actions on timeline activities
    handleMenuSelect: function (component, event, helper) {
        helper.menuSelectHelper(component, event);
    },

    //method to enable save button when status is selected
    enableSave: function (component, event) {
        document.getElementById("selectStatusSave").disabled = false;
        component.set("v.selectedStatus", event.currentTarget.value);
    },
    //method called on click of apply button
	
    applyfilters: function (component, event, helper) {
        if (component.get("v.typesToFilter").length == 0) {
            component.set("v.typeFilterError", true);
        } else {
            component.set("v.typeFilterError", false);
            helper.applyFilterHelper(component, event, helper, null, true);
            helper.toggleFilterListHelper(component, event);
        }
        component.set("v.showAllClicked", false);
    },
    updateFilterCriteria: function (component, event, helper) {
        try {
            let typeFilterList = component.get("v.typeFilterList");
            var selectedList = component.get("v.typesToFilter");
            let isChecked = event.currentTarget.checked;// event.getSource().get("v.checked");
            let type_changed = event.currentTarget.name;// event.getSource().get("v.name");
            // added by shashank for bug # 00029459
            if (type_changed == 'all') {
                if (component.get("v.partialChecked")) { isChecked = false; }
                if (isChecked) {
                    selectedList = ['all'];
                } else {
                    selectedList = [];
                }
            } else {
                if (selectedList.includes('all')) {
                    if (isChecked) {
                        selectedList = typeFilterList.map(function (val) {
                            return val.value;
                        });

                    } else {
                        selectedList = typeFilterList.filter(item => !['all', type_changed].includes(item.value)).map(function (val) {
                            return val.value;
                        });
                    }
                } else {
                    if (isChecked) {
                        selectedList.push(type_changed);
                        if (!selectedList.includes('all') && typeFilterList.length - selectedList.length == 1) {
                            selectedList.push('all');
                        } else {

                        }
                    } else {
                        selectedList = selectedList.filter(val => val != type_changed);
                        if (selectedList.length > 0) {
                        }
                    }
                }

            }
            typeFilterList.forEach(val => {
                if ((type_changed == 'all' && selectedList.includes('all')) || selectedList.includes(val.value)) {
                    val.checked = true;
                } else { val.checked = false; }
            });
            //console.log('typeFilterList' + JSON.stringify(typeFilterList));
            // added by shashank for bug # 00029459
            if (selectedList.includes('all')) {
                component.set("v.partialChecked", false);
            } else {
                if (selectedList.length > 0) {
                    component.set("v.partialChecked", true);
                } else {
                    component.set("v.partialChecked", false);
                }
            }
            component.set("v.typeFilterList", typeFilterList);
            component.set('v.typesToFilter', selectedList);
        } catch (err) {
            console.log(err.message + ' - ' + err.stack);
        }
    },
    closeFilter: function (component, event, helper) {
        helper.toggleFilterListHelper(component, event);
    },
    //Set date range based on date filter selected
    changeDateRange: function (component, event, helper) {
        helper.changeDateRangeHelper(component, event, helper);
    },
    //to expand all compact layouts
    expandCollapseAll: function (component, event, helper) {
        //Added by shashank for Mobile to make code reusable in helper
        helper.handleExpandCollapse(component, event, helper);
    },

    //to expand selected compact layout
    expandSingle: function (component, event, helper) {
        helper.expandSingleHelper(component, event, helper);
    },
    //Update ownerfilter value
    changeOwnerFilter: function (component, event, helper) {
        component.set("v.ownerFilter", event.currentTarget.value);
    },
	//Cmp Show according to device in AA3.1
    toggleFilterList: function (component, event, helper) {
        if (!component.get("v.isPhoneDevice")) {
            helper.toggleFilterListHelper(component, event);
        }
        else {
            var navService = component.find("navService");
            var pageReference = {
                "type": "standard__component",
                "attributes": {
                    "componentName": "c__AT_Filter"
                },
                "state": {
                    c__typeFilterList: JSON.stringify(component.get("v.typeFilterList")),
                    c__typesToFilter: JSON.stringify(component.get("v.typesToFilter")),
                    c__dateRangeFilter: component.get("v.dateRangeFilter"),
                    c__ownerFilter: component.get("v.ownerFilter"),
                    c__activityLabelSingular: component.get("v.activityLabelSingular"),
                    c__activityLabel: component.get("v.activityLabel"),
                    c__disablefilterRestore: component.get("v.disablefilterRestore")
                }
            };
            navService.navigate(pageReference);
        }
    },

    //toggle spinner
    toggle: function (cmp, event) {
        var spinner = cmp.find("mySpinner");
        $A.util.toggleClass(spinner, "slds-hide");
    },

    //To open view all VF page
    pastActivities: function (component, event, helper) {
        //Changes done by Shashank for Salesforce1
        var url = '/apex/SearchActivities_Attachments_AA?recId=' + component.get("v.recordId");
        if (component.get("v.isPhoneDevice")) {
            var urlEvent = $A.get("e.force:navigateToURL");
            urlEvent.setParams({
                "url": url
            });
            urlEvent.fire();
        } else {
            window.open(url, '_blank');
        }
        //Changes end by shashank
    },

    //Add newly created record from create new task with multiple association
    addNewRecordToTimeline: function (component, event, helper) {
        helper.addNewRecordHelper(component, event, helper);
    },

    checkArchived: function (component, event, helper) {
        let url = event.target.dataset.url;
        if (event.currentTarget.dataset.value == 'true') {
            component.set("v.showViewError", true);
        }
        if (url) {
            var urlEvent = $A.get("e.force:navigateToURL");
            urlEvent.setParams({
                "url": url
            });
            urlEvent.fire();
        }

    },

    // edit task refresh Issue by Rohit
    addEditRecordToTimeline: function (component, event, helper) {
        //helper.addEditRecordHelper(component, event, helper);
        helper.refreshHelper(component, event, helper);
    },
    handleActivityActions: function (component, event, helper) {
        let action = event.getParam("value");
        if (action == 'Filter') {
            helper.toggleFilterListHelper(component, event);
            component.set("v.currentOption", 'Filter');
        } else if (action == 'Refresh') {
            helper.refreshHelper(component, event, helper);
            component.set("v.currentOption", 'Refresh');

        }     //Added by shashank for Mobile to make code reusable in helper
        else if (action == 'Collapse All' || action == 'Expand All') {
            helper.handleExpandCollapse(component, event, helper);
            component.set("v.currentOption", 'ExpandCollapse');
        }
    },
    onGroupingHeaderClick: function (component, event) {
        let clickedId = event.currentTarget.id;
        let activityHidden;
        let collapsedGroups = component.get("v.collapsedGroups");
        if (collapsedGroups && collapsedGroups.includes(clickedId)) {
            collapsedGroups = collapsedGroups.replaceAll(clickedId, "");
            collapsedGroups = collapsedGroups.replaceAll("__", "");
            activityHidden = false;
        } else {
            collapsedGroups = collapsedGroups + '_' + clickedId;
            activityHidden = true;
        }
        let pastActivityList = component.get("v.activityHistoryListToDisplay");
        var result = pastActivityList.filter(activity => {
            return activity.groupingUniqueKey === clickedId
        });
        for (let i = 0; i < result.length; i++) {
            result[i].hideActivity = activityHidden;

        }
        var index = pastActivityList.findIndex(activity => {
            return activity.groupingUniqueKey === clickedId
        });
        if (index + 1 == pastActivityList.length) {
            if (activityHidden == true) {
                component.set("v.lastHeaderCollapsed", true);
            } else {
                component.set("v.lastHeaderCollapsed", false);
            }
        }

        component.set("v.activityHistoryListToDisplay", pastActivityList);
        component.set("v.collapsedGroups", collapsedGroups);
    },
    handleNaviagteTo: function (component, event, helper) {
        let url = event.target.dataset.url;
        var urlEvent = $A.get("e.force:navigateToURL");
        urlEvent.setParams({
            "url": url
        });
        urlEvent.fire();
    },
    handleFilterRestore: function (component, event, helper) {
        helper.handleFilterSaveOrReset(component, event, helper, 'Reset');
        component.set("v.showAllClicked", false);
    },
    handleFilterSave: function (component, event, helper) {
        if (component.get("v.typesToFilter").length == 0) {
            component.set("v.typeFilterError", true);
        } else {
            component.set("v.typeFilterError", false);
            helper.handleFilterSaveOrReset(component, event, helper, 'Save');
        }
        component.set("v.showAllClicked", false);
    },
    onUpcomingHeaderClick: function (component, event, helper) {
        component.set("v.showUpcoming", !component.get("v.showUpcoming"));
    },
    handleShowAllActivities: function (component, event, helper) {
        component.set("v.ownerFilter", "all");
        component.set("v.dateRangeFilter", "all");
        component.set("v.typesToFilter", ["all"]);
        //Added by shashank for bug # 00029474 by shashank
        component.set("v.showAllClicked", true);
        let typeFilterList = component.get("v.typeFilterList");
        typeFilterList.forEach(val => {
            val.checked = true;
        });
        component.set("v.typeFilterList", typeFilterList);
        //changes end here
        helper.applyFilterHelper(component, event, helper, null, true);
    },
    handleApplicationEvent: function (component, event, helper) {
        var opType = event.getParam("opType");
        var category = event.getParam("category");
        if (category == 'AT_Filter') {
            if (opType == 'Save') {
                component.set("v.ownerFilter", event.getParam("ownerFilter"));
                component.set("v.dateRangeFilter", event.getParam("dateRangeFilter"));
                component.set("v.typeFilterList", event.getParam("typeFilterList"));
                component.set("v.typesToFilter", event.getParam("typesToFilter"));
                component.set("v.showAllClicked", false);
                helper.handleFilterSaveOrReset(component, event, helper, 'Save');
            } else if (opType == 'Apply') {
                component.set("v.ownerFilter", event.getParam("ownerFilter"));
                component.set("v.dateRangeFilter", event.getParam("dateRangeFilter"));
                component.set("v.typeFilterList", event.getParam("typeFilterList"));
                component.set("v.typesToFilter", event.getParam("typesToFilter"));
                component.set("v.isFilterClicked", false);
                component.set("v.showAllClicked", false);
                helper.applyFilterHelper(component, event, helper, null, true);
                helper.toggleFilterListHelper(component, event);
            } else if (opType == 'Reset') {
                component.set("v.isFilterClicked", false);
                helper.handleFilterSaveOrReset(component, event, helper, 'Reset');
                component.set("v.showAllClicked", false);
            } else if (opType == 'Cancel') {
                component.set("v.isFilterClicked", false);
            }
        } else if (category == 'Task_Revoke') {
            if (opType == 'Save') {
                component.set("v.selectedStatus", event.getParam("selectedStatus"));
                helper.updateTask(component, event, helper);
            } else if (opType == 'Cancel') {
                component.set("v.selectedStatus", event.getParam("selectedStatus"));
                if (component.get("v.isPhoneDevice")) {
                    helper.handleStatusPopupRedirect(component, event, helper, false);
                } else {
                    //Added by shashank for bug # 00029468 by shashank
                    component.set("v.showStatusPopup", false);
                }
                helper.closeModelAndUncheck(component, event, helper);
            }
        }
    }
})