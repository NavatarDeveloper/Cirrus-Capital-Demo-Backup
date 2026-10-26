/*
        ** Project: 		ActivityAssociation Version 2.0
        ** Created Date:	13-April-2018
        ** Module: 			Activity Timeline
        ** Controller: 		ActivityTimelineHelper
        ** Description:		Client side helper for timeline component and controller
        ** Developer: 		Akash Punera
        ** Last Modified: 	Akash Punera (16-May-2018)
    */
({
    //Function call on load of ActivityTimeline component
    onInitHelper: function (component, event, helper) {
        component.set("v.disableLoadMorePast", false);
        component.set("v.disableShowMoreOpen", false);
        //Set show error false
        component.set("v.showErrorMessage", false);

        //Set false by default
        component.set("v.expandCollapse", false);

        //get description details
        var getDescriptionDetails = component.get("c.getDescriptionFieldDetails");

        //Defince call back to set object labels
        getDescriptionDetails.setCallback(this, function (response) {
            var state = response.getState();
            if (state === "SUCCESS") {

                //store response
                var returnValue = response.getReturnValue();
                component.set("v.descriptionDetail", returnValue);
            }
            //show error on timeline
            else {
                var message;
                var errors = response.getError();
                if (errors && errors.length > 0) {
                    message = errors[0].message;
                }
                component.set("v.errorMessage", message);
                component.set("v.showErrorMessage", true);
                helper.toggleSpinner(component);
            }
        });

        //call method to get label for objects
        $A.enqueueAction(getDescriptionDetails);


        //getlabel for Task event and activity
        var getLabels = component.get("c.findObjectLabels");

        //Defince call back to set object labels
        getLabels.setCallback(this, function (response) {
            var state = response.getState();

            if (state === "SUCCESS") {
                //store response
                var returnValue = response.getReturnValue();

                component.set("v.activityLabel", returnValue[0].split('¤')[0]);
                component.set("v.activityLabelSingular", returnValue[0].split('¤')[1]);
                component.set("v.taskLabel", returnValue[1].split('¤')[0]);
                component.set("v.taskLabelPlural", returnValue[1].split('¤')[1]);
                component.set("v.eventLabel", returnValue[2].split('¤')[0]);
                component.set("v.eventLabelPlural", returnValue[2].split('¤')[1]);
            }
            //show error on timeline
            else {
                var message;
                var errors = response.getError();
                if (errors && errors.length > 0) {
                    message = errors[0].message;
                }
                component.set("v.errorMessage", message);
                component.set("v.showErrorMessage", true);
                helper.toggleSpinner(component);
            }
        });

        //call method to get label for objects
        $A.enqueueAction(getLabels);
        this.fetchInitFilter(component, event, helper);
    },
    setShowMoreButtonPosition: function (component) {
        var recId = component.get("v.recordId");
        var cwidth1 = component.find("pastActSection").getElement().clientWidth;
        var showMoreHistoryButton = document.getElementById("showMoreBtn" + recId);
        var showMoreButton = component.find("showMoreButton");
        if (cwidth1 > 650) {
            showMoreHistoryButton.classList.add("align-center");
            if (!$A.util.hasClass(showMoreButton, "More_steps_right")) {
                $A.util.addClass(showMoreButton, "More_steps_right");
                component.set("v.centerAlignClass", "More_steps_right");
            }
        }
        else {
            showMoreHistoryButton.classList.remove("align-center");
            $A.util.removeClass(showMoreButton, "More_steps_right");
            component.set("v.centerAlignClass", "");
        }

    },
    //To set number of records to be shown for open activity
    showMore: function (component, event, helper) {

        this.loadMoreActivityHelper(component, event, helper, 8, 'open');

        var listSize = component.get("v.openActivityDisplaySize");
        listSize = listSize + 8;
        component.set("v.openActivityDisplaySize", listSize);
    },
    showMoreHistory: function (component, event, helper) {

        var listSize = event.getSource().get("v.value");
        component.set("v.selectedShowMoreCount", parseInt(listSize));

        this.loadMoreActivityHelper(component, event, helper, parseInt(listSize), 'past');

        var displayedSize = component.get("v.activityHistoryDisplaySize");
        listSize = parseInt(listSize) + displayedSize;
        component.set("v.activityHistoryDisplaySize", listSize);
    },
    showMoreOnButtonClick: function (component, event, helper) {
        var listSize = event.getSource().get("v.value");

        this.loadMoreActivityHelper(component, event, helper, parseInt(listSize), 'past');

        var displayedSize = component.get("v.activityHistoryDisplaySize");
        listSize = parseInt(listSize) + displayedSize;
        component.set("v.activityHistoryDisplaySize", listSize);
    },
    expandAllIcons: function (component) {
        var recId = component.get("v.recordId");
        var activityHistorySize = component.get("v.activityHistoryListToDisplay");
        var openActivitySize = component.get("v.activityListToDisplay");
        var classListExpand;
        var classListCollapse;
        for (var i = 0; i < activityHistorySize.length; i++) {
            classListExpand = document.getElementById('expandIcon__His' + i + recId);
            if (classListExpand) {
                classListExpand.className = 'slds-hide';
            }

            classListCollapse = document.getElementById('collapseIcon__His' + i + recId);
            if (classListCollapse) {
                classListCollapse.className = 'slds-show';
            }


        }
        for (var i = 0; i < openActivitySize.length; i++) {
            classListExpand = document.getElementById('expandIcon__' + i + recId);
            if (classListExpand) {
                classListExpand.className = 'slds-hide';
            }
            classListCollapse = document.getElementById('collapseIcon__' + i + recId);
            if (classListCollapse) {
                classListCollapse.className = 'slds-show';
            }
        }
    },
    collapseAllIcons: function (component) {
        var recId = component.get("v.recordId");
        var activityHistorySize = component.get("v.activityHistoryListToDisplay");
        var openActivitySize = component.get("v.activityListToDisplay");
        var classListExpand;
        var classListCollapse;
        for (var i = 0; i < activityHistorySize.length; i++) {
            classListExpand = document.getElementById('expandIcon__His' + i + recId);
            if (classListExpand) {
                classListExpand.className = '';
            }
            classListCollapse = document.getElementById('collapseIcon__His' + i + recId);
            if (classListCollapse) {
                classListCollapse.className = 'slds-hide';
            }


        }
        for (var i = 0; i < openActivitySize.length; i++) {
            classListExpand = document.getElementById('expandIcon__' + i + recId);
            if (classListExpand) {
                classListExpand.className = '';
            }
            classListCollapse = document.getElementById('collapseIcon__' + i + recId);
            if (classListCollapse) {
                classListCollapse.className = 'slds-hide';
            }


        }
    },
    toggleSpinner: function (component) {
        component.set("v.mainSpinnerLoading", !component.get("v.mainSpinnerLoading"));
    },
    toggleButtonSpinner: function (component) {
        var spinner;
        spinner = component.find("buttonClickSpinner");
        $A.util.toggleClass(spinner, "slds-hide");
    },
    toggleLoadMoreSpinner: function (component) {
        component.set("v.loadMoreSpinner", !component.get("v.loadMoreSpinner"));
    },
    hideButtonSpinner: function (component) {
        var spinner;
        spinner = component.find("buttonClickSpinner");
        if (!$A.util.hasClass(spinner, "slds-hide")) {
            $A.util.toggleClass(spinner, "slds-hide");
        }
    },
    hideSpinner: function (component) {
        component.set("v.mainSpinnerLoading", false);
    },
    refreshHelper: function (component, event, helper) {
        if ($A.util.hasClass(component.find("filterButton"), "slds-is-selected")) {
            helper.toggleFilterListHelper(component, event);
            $('.filterList:visible').hide();
        }
        helper.toggleSpinner(component);

        //Call onInitHelper function to initialize past and open activities list for lightning attributes.
        helper.onInitHelper(component, event, helper);
    },

    updateTaskStatus: function (component, event, helper) {

        //show popup if multiple status exists
        let clickedValue = event.getSource().get("v.checked");
        var taskId = event.getSource().get("v.name").split('#')[0];
        component.set("v.recordIdForAction", taskId);
        //Recordtype of checked Task
        var recordType = event.getSource().get("v.name").split('#')[2];//event.currentTarget.dataset.value;
        var getStatusValues = component.get("c.getStatusValues");
        var type;
        if (clickedValue) {
            type = "closed";
            component.set("v.isClosedTask", true);
            let activityListToDisplay = component.get("v.activityListToDisplay");
            let index = activityListToDisplay.findIndex(val => val.recordId == taskId);
            if (index > -1) {
                activityListToDisplay[index]['Status'] = 'Completed';
            }
            component.set("v.activityListToDisplay", activityListToDisplay);
        } else {
            type = "open";
            component.set("v.isClosedTask", false);
        }
        getStatusValues.setParams({
            recordTypeId: recordType,
            statusType: type,
        });

        //Define call back to be executed after apex function is called
        getStatusValues.setCallback(this, function (response) {
            var state = response.getState();
            if (state === "SUCCESS") {
                component.set("v.taskStatusList", response.getReturnValue());
                //Update status if single value is present and strike out task
                if (response.getReturnValue() && response.getReturnValue().length == 1) {
                    component.set("v.selectedStatus", response.getReturnValue()[0]);
                    helper.updateTask(component, event, helper);
                }//else show popup
                else {
                    helper.handleStatusPopupRedirect(component, event, helper, true);
                }

            }
        });
        $A.enqueueAction(getStatusValues);
    },

    updateTask: function (component, event, helper) {
        helper.toggleSpinner(component);
        var taskId = component.get("v.recordIdForAction");
        let activityListToDisplay = component.get("v.activityListToDisplay");
        let index = activityListToDisplay.findIndex(val => val.recordId == taskId);
        if (index > -1) {
            activityListToDisplay[index]['Status'] = component.get("v.selectedStatus");
        }
        component.set("v.activityListToDisplay", activityListToDisplay);


        var updateTaskStatusAction = component.get("c.updateTaskStatus");
        updateTaskStatusAction.setParams({
            taskId: taskId,
            status: component.get("v.selectedStatus")
        });
        //Define call back to be executed after apex function is called
        updateTaskStatusAction.setCallback(this, function (response) {
            var state = response.getState();

            if (state === "SUCCESS") {
                if (component.get("v.isClosedTask")) {
                    document.getElementById(taskId + "#subject").classList.add("strikedText");
                } else {
                    document.getElementById(taskId + "#subject").classList.remove("strikedText");
                }
                helper.handleStatusPopupRedirect(component, event, helper, false);
            } else {
                component.set("v.showErrorMessage", true);
                var errorMessage;
                var errors = response.getError();
                var checkBox = document.getElementById(taskId + '#checkBoxDiv');
                var errorIcon = document.getElementById(taskId + '#errorIcon');
                var errorSection = document.getElementById(taskId + '#errorMessage');
                if (errors && errors.length > 0) {
                    errorMessage = errors[0].message;
                }
                //showerror on individual task

                var errorContent = '<div class="taskStatusError slds-m-bottom--small slds-m-bottom_small " style="color:rgb(194, 57, 52); padding-top: 8px;padding-left: 5px;" >';
                errorContent += '<strong>There was a problem updating this ' + component.get("v.taskLabel").toLowerCase() + '.</strong>';
                errorContent += '<p class="errorText">';
                errorContent += errorMessage;
                errorContent += '</p></div>';
                if (errorSection) {
                    errorSection.innerHTML = errorContent;
                }

                if (checkBox) {
                    checkBox.style.display = "none";
                }
                if (errorIcon) {
                    errorIcon.style.display = "block";
                }
                helper.handleStatusPopupRedirect(component, event, helper, false);
            }
            helper.toggleSpinner(component);
        });
        $A.enqueueAction(updateTaskStatusAction);
    },

    menuSelectHelper: function (component, event) {

        var selectedMenuItemValue = event.getParam("value");
        var recordId = selectedMenuItemValue.split('¤')[1];
        var buttonName = selectedMenuItemValue.split('¤')[0];
        var recordApi = selectedMenuItemValue.split('¤')[2];
        var recordTypeId = selectedMenuItemValue.split('¤')[3];
        //For event need to send subject
        var recordSubject = selectedMenuItemValue.split('¤')[4];
        if (!recordTypeId) {
            recordTypeId = '012000000000000AAA';
        }
        var recordType = '';
        if (recordApi === 'task' || recordApi === 'call') {
            recordType = component.get("v.taskLabel");
        } else if (recordApi === 'event') {
            recordType = component.get("v.eventLabel");
        } else if (recordApi === 'email') {
            recordType = 'Email Message';
        } else {
            recordType = 'List Email'
        }

        if (buttonName === 'Show More') {
            //Changed window.open to navigateToUrl for Mobile compatibility by Shashank.
            var urlEvent = $A.get("e.force:navigateToURL");
            urlEvent.setParams({
                "url": "/" + recordId
            });
            urlEvent.fire();

        } else if (buttonName === 'Edit') {
            var checkEditAccess = component.get("c.checkEditAccess");
            checkEditAccess.setParams({
                recordId: recordId
            });
            $A.enqueueAction(checkEditAccess);

            checkEditAccess.setCallback(this, function (response) {
                if (response.getReturnValue()) {
                    let componentName = 'c:MultipleAssociationPopup';
                    component.set("v.recordIdForAction", recordId);
                    if (recordId && recordId.startsWith('00U')) {
                        componentName = 'c:MultipleAssociationEventPopup';
                    }
                    let compParams = {
                        //"label":"Edit",
                        "recordId": recordId,
                        "timelineEdit": true,
                        "subject": recordSubject
                    };
                    if (component.get("v.isPhoneDevice")) {
                        var evt = $A.get("e.force:navigateToComponent");
                        evt.setParams({
                            componentDef: componentName,
                            componentAttributes: compParams
                        });
                        evt.fire();
                    } else {
                        $A.createComponent(
                            componentName,
                            compParams,
                            function (editTask) {
                                if (component.isValid()) {
                                    var targetCmp = component.find('showEditTaskPopup');
                                    var body = targetCmp.get("v.body");
                                    body.push(editTask);
                                    targetCmp.set("v.body", body);
                                }
                            }
                        );
                    }
                } else {
                    component.set("v.showEditError", true);
                }
            });

        } else if (buttonName === 'Delete') {
            component.set("v.recordIdForAction", recordId);
            component.set("v.objectType", recordType);
            if (component.get("v.isPhoneDevice")) {
                var evt = $A.get("e.force:navigateToComponent");
                evt.setParams({
                    componentDef: "c:deletepopup",
                    componentAttributes: {
                        objectType: recordType,
                        showDeleteTask: true,
                        recordId: recordId,
                        url: window.location.href
                    }
                });
                evt.fire();
            } else {
                component.set("v.showDeleteTask", true);
            }

        } else if (buttonName === 'Follow_Up_Task' || buttonName == 'Follow_Up_Event') {

            var checkEditAccess = component.get("c.checkEditAccess");
            checkEditAccess.setParams({
                recordId: recordId,
                "redirectUrl": window.location.href
            });
            $A.enqueueAction(checkEditAccess);

            checkEditAccess.setCallback(this, function (response) {
                if (response.getReturnValue()) {
                    let componentName = 'c:MultipleAssociationPopup';
                    component.set("v.recordIdForAction", recordId);
                    if (buttonName == 'Follow_Up_Event') {
                        componentName = 'c:MultipleAssociationEventPopup';
                    }
                    let compParams = {
                        "recordId": recordId,
                        "timelineEdit": true,
                        "subject": recordSubject,
                        "saveType": "insert",
                        "label": buttonName == 'Follow_Up_Event' ? 'Event' : 'Task'
                    }
                    if (component.get("v.isPhoneDevice")) {
                        var evt = $A.get("e.force:navigateToComponent");
                        evt.setParams({
                            componentDef: componentName,
                            componentAttributes: compParams
                        });
                        evt.fire();
                    } else {
                        $A.createComponent(
                            componentName,
                            compParams,
                            function (editTask) {
                                if (component.isValid()) {
                                    var targetCmp = component.find('showEditTaskPopup');
                                    var body = targetCmp.get("v.body");
                                    body.push(editTask);
                                    targetCmp.set("v.body", body);
                                }
                            }
                        );
                    }
                } else {
                    component.set("v.showEditError", true);
                }
            });

            //var currentUrl = window.location.href;
            //window.open(currentUrl.split('?')[0]+'?c__recordId='+recordId+'&c__recordtypeid='+recordTypeId+'&c__actionName=NewTask&c__taskObjectLabel='+component.get("v.taskLabel"),'_blank');

        }
    },

    applyFilterHelper: function (component, event, helper, showMoreType, onInit) {
        if (onInit) {
            this.toggleButtonSpinner(component);
            component.set("v.isLoadEvent", false);
        } else {
            component.set("v.isLoadEvent", true);
        }
        let typesToFilter = component.get("v.typesToFilter");
        let dateRangeFilter = component.get('v.dateRangeFilter');
        let ownerFilter = component.get("v.ownerFilter");
        let typeFilterList = component.get("v.typeFilterList");
        var filters = typesToFilter;
        var activityTypeFilterText = '';
        let selectedValues = typeFilterList.filter(val => val.checked == true);
        selectedValues = (selectedValues || []).map(function (item) { return item.label });

        if (selectedValues.includes('All types')) {
            activityTypeFilterText = 'All types';
            // added by shashank for bug # 00029459
            component.set("v.partialChecked", false);

        } else {
            activityTypeFilterText = selectedValues.join(',');
            // added by shashank for bug # 00029459
            component.set("v.partialChecked", true);
        }
        let indi = activityTypeFilterText.lastIndexOf(',');
        if (indi > -1) {

            activityTypeFilterText = activityTypeFilterText.substring(0, indi) + ' and ' + activityTypeFilterText.substring(indi + 1, activityTypeFilterText.length);
        }
        component.set("v.activityTypeFilterText", activityTypeFilterText);
        var addOverDueTask = false;
        var addOverDueCall = false;
        //Date range filter
        var dateRangeFilterText = component.get("v.dateRangeFilterText");
        //Owner filter
        var ownerFilterText = component.get("v.ownerFilterText");
        if (ownerFilter != 'all' || dateRangeFilter != 'all' || !filters.includes('all')) {
            component.set("v.isFilterApplied", true);
        } else {
            component.set("v.isFilterApplied", false);
        }
        //Logged in user id

        var index = filters.indexOf("all");
        var subtypeQuery = [];
        var finalQueryString = '';
        var loadTask = false;
        var loadEvent = false;
        var taskQueryString = '';
        var eventQueryString = '';
        if (index < 0) {
            for (var i = 0; i < filters.length; i++) {
                if (filters[i].includes("list_email")) {
                    // AA v2.4 Summer'19 Fix
                    subtypeQuery.push("((activitySubtype = 'task' OR activitySubtype = 'ListEmail') AND subject like 'List Email:%')");
                } else if (!filters[i].includes("task") && !filters[i].includes("call")) {
                    subtypeQuery.push("(activitySubtype = '" + filters[i] + "')");
                }
                if (filters[i].includes("task")) {
                    subtypeQuery.push("(activitySubtype = '" + filters[i] + "' AND (NOT subject like 'List Email:%'))");
                    loadTask = true;
                    addOverDueTask = true;
                }
                if (filters[i].includes("call")) {
                    subtypeQuery.push("(activitySubtype = '" + filters[i] + "' AND (NOT subject like 'List Email:%'))");
                    loadTask = true;
                    addOverDueCall = true;
                }
                if (filters[i].includes("event")) {
                    loadEvent = true;
                }
            }
        } else {
            loadTask = true;
            loadEvent = true;
            addOverDueCall = true;
            addOverDueTask = true;
        }
        if (subtypeQuery.length > 0) {
            finalQueryString = subtypeQuery.join(' OR ');
            finalQueryString = '(' + finalQueryString + ')';
        }

        subtypeQuery = [];
        var dateQuery = '';
        var userQuery = '';

        if (dateRangeFilter != "all") {
            if (parseInt(dateRangeFilter) > 0) {
                subtypeQuery.push('(activityDate <= :compareToDate AND activityDate >= :todaysDate) ');
            } else {
                subtypeQuery.push('(activityDate >= :compareToDate AND activityDate <= :todaysDate) ');
            }
            dateQuery = subtypeQuery[0];
        }
        let dateFilterList = component.get("v.dateFilterList");
        dateRangeFilterText = dateFilterList.filter(val => val.value == dateRangeFilter)[0].label;
        component.set("v.dateRangeFilterText", dateRangeFilterText);

        //if owner filter is selected
        if (ownerFilter != "all") {
            subtypeQuery.push('(ownerId = :userId)');
            userQuery = 'AND (ownerId = :userId)';
            ownerFilterText = 'My activities';
        } else {
            ownerFilterText = 'All activities';
        }
        component.set("v.ownerFilterText", ownerFilterText);
        if (loadTask && subtypeQuery.length > 0) {
            taskQueryString = subtypeQuery.join(' AND ');
        }
        if (loadEvent && subtypeQuery.length > 0) {
            eventQueryString = subtypeQuery.join(' AND ');

        }
        if (!loadTask) {
            taskQueryString = 'NoTask';
        }
        if (!loadEvent) {
            eventQueryString = 'NoEvent';
        }
        if (finalQueryString != '' && subtypeQuery.length > 0) {
            finalQueryString = finalQueryString + ' AND ' + subtypeQuery.join(' AND ');
        } else if (finalQueryString == '') {
            finalQueryString = subtypeQuery.join(' AND ');
        }

        if (addOverDueTask) {
            if (finalQueryString != '') {
                finalQueryString = '( ' + finalQueryString + ' ) ' + "OR (isClosed = false AND activityDate != null AND activityDate <: todaysDate AND activitysubtype != 'event' AND activitysubtype != 'call' " + userQuery + ")";
            } else {
                finalQueryString = " (isClosed = false AND activityDate != null AND activityDate <: todaysDate AND activitysubtype != 'event' AND activitysubtype != 'call' " + userQuery + ")";
            }

            if (loadTask) {
                if (taskQueryString != '') {
                    if (!addOverDueCall) {
                        taskQueryString = "( (" + taskQueryString + ") AND taskSubType = 'task' ) " + "OR (isClosed = false AND activityDate != null AND activityDate <: todaysDate AND tasksubtype = 'task' " + userQuery + ")";
                    } else {
                        taskQueryString = " (" + taskQueryString + ")  " + "OR (isClosed = false AND activityDate != null AND activityDate <: todaysDate AND tasksubtype = 'task' " + userQuery + ")";
                    }
                } else {
                    if (!addOverDueCall) {
                        taskQueryString = "((taskSubtype = 'task') OR (isClosed = false AND activityDate != null AND activityDate <: todaysDate AND tasksubtype = 'task' " + userQuery + "))";
                    } else {
                        taskQueryString = "((taskSubtype = 'task' OR taskSubtype = 'call') OR (isClosed = false AND activityDate != null AND activityDate <: todaysDate AND tasksubtype = 'task' " + userQuery + "))";
                    }
                }
            }
        }

        if (addOverDueCall) {
            if (finalQueryString != '') {
                finalQueryString = "( " + finalQueryString + " ) " + "OR (isClosed = false AND activityDate != null AND activityDate <: todaysDate AND activitysubtype != 'event' AND activitysubtype = 'call' " + userQuery + ")";
            } else {
                finalQueryString = " (isClosed = false AND activityDate != null AND activityDate <: todaysDate AND activitysubtype != 'event' AND activitysubtype = 'call' " + userQuery + ")";
            }

            if (loadTask) {
                if (taskQueryString != '') {
                    if (!addOverDueTask) {
                        taskQueryString = "( (" + taskQueryString + ") AND taskSubtype = 'call' ) " + "OR (isClosed = false AND activityDate != null AND activityDate <: todaysDate AND tasksubtype = 'call' " + userQuery + ")";
                    } else {
                        taskQueryString = "(" + taskQueryString + ") " + "OR (isClosed = false AND activityDate != null AND activityDate <: todaysDate AND tasksubtype = 'call' " + userQuery + ")";
                    }
                } else {
                    if (!addOverDueTask) {
                        taskQueryString = "((taskSubtype = 'call') OR (isClosed = false AND activityDate != null AND activityDate <: todaysDate AND tasksubtype = 'call' " + userQuery + "))";
                    } else {
                        taskQueryString = "((taskSubtype = 'call' OR taskSubtype = 'task') OR (isClosed = false AND activityDate != null AND activityDate <: todaysDate AND tasksubtype = 'call' " + userQuery + "))";
                    }

                }
            }
        }
        if (ownerFilter == "all" && dateRangeFilter == "all" && index >= 0) {
            finalQueryString = '';
            taskQueryString = '';
        }

        component.set("v.filterCondition", finalQueryString);
        component.set("v.filterConditionTask", taskQueryString);
        component.set("v.filterConditionEvent", eventQueryString);

        var filteredOwnerList = [];
        var filteredOwnerHistoryList = [];
        filteredOwnerHistoryList = component.get("v.activityHistoryListToDisplay");
        filteredOwnerList = component.get("v.openActivityListToDisplay");
        this.loadActivities(component, event, helper);
        //   helper.setShowMoreButtonPosition(component);
    },

    toggleFilterListHelper: function (component, event) {
        if (!component.get("v.isPhoneDevice")) {
            var filterIcon = document.getElementById("filterIcon" + component.get("v.recordId"));
            if (filterIcon.style.display == '' || filterIcon.style.display == 'none') {
                component.set("v.isFilterClicked", true);
                filterIcon.style.display = 'block';
            } else if (filterIcon.style.display == 'block') {
                filterIcon.style.display = 'none';
                component.set("v.isFilterClicked", false);
            }
        }
    },


    //Method to show toast based on type and message
    showToast: function (message, mode, type, title) {
        var toastEvent = $A.get("e.force:showToast");
        toastEvent.setParams({
            "title": title,
            "message": message,
            "type": type,
            "title": title
        });
        toastEvent.fire();
    },
    addNewRecordHelper: function (component, event, helper) {
        var activityId = event.getParam("arguments").newActivityId;
        var relatedToId = event.getParam("arguments").relatedAssociationsId;
        var masterRecordId = component.get("v.recordId");
        if (relatedToId && relatedToId.includes(masterRecordId)) {
            var getActivities = component.get("c.getActivityList");
            //set current record id as a parameter
            getActivities.setParams({
                objectId: masterRecordId,
                recordId: activityId,
                openActivitiesToLoad: "1",
                //donot load past activities on show more
                pastActivitiesToLoad: "1",
                listRecordId: [],
                whereQueryString: "",
                whereQueryStringTask: "",
                filterRange: "all",
                whereQueryStringEvent: ""
            });

            //Define call back to be executed after apex function is called
            getActivities.setCallback(this, function (response) {
                var state = response.getState();
                if (state === "SUCCESS") {
                    //store response
                    var returnValue = response.getReturnValue();
                    console.log('new record Activity' + JSON.stringify(returnValue));
                    //get newly added activity
                    var newActivity = returnValue[0];

                    var whoIdToNameFromController = newActivity["mapHeaderWhoIdToName"];
                    var whatIdToNameFromController = newActivity["mapHeaderWhatIdToName"];
                    var EmailReceipientIdToNameFromController = newActivity["mapHeaderEmailReceipientIdToName"];
                    var newWhoMapForComponent = [];
                    var newWhatMapForComponent = [];
                    var newEmailReceipientMapForComponent = [];
                    var openActList = component.get("v.activityListToDisplay");
                    var actHistoryList = component.get("v.activityHistoryListToDisplay");

                    for (var key in whoIdToNameFromController) {
                        newWhoMapForComponent.push({ value: whoIdToNameFromController[key], key: key });
                    }
                    for (var key in whatIdToNameFromController) {
                        newWhatMapForComponent.push({ value: whatIdToNameFromController[key], key: key });
                    }
                    for (var key in EmailReceipientIdToNameFromController) {
                        newEmailReceipientMapForComponent.push({ value: EmailReceipientIdToNameFromController[key], key: key });
                    }
                    newActivity["mapHeaderWhoIdToName"] = newWhoMapForComponent;
                    newActivity["mapHeaderWhatIdToName"] = newWhatMapForComponent;
                    newActivity["mapHeaderEmailReceipientIdToName"] = newEmailReceipientMapForComponent;
                    let lastGroupingKey;
                    let listIds = component.get("v.setOfLoadedActivities");
                    listIds.push(newActivity['recordId']);
                    component.set("v.setOfLoadedActivities", listIds);
                    if (newActivity.isPastActivity) {
                        actHistoryList.push(newActivity);
                        actHistoryList = helper.sortActvities(component, helper, actHistoryList);
                        for (var i = 0; i < actHistoryList.length; i++) {
                            let collapsedSections = component.get("v.collapsedGroups");
                            if (collapsedSections.includes(actHistoryList[i].groupingUniqueKey)) {
                                actHistoryList[i].hideActivity = true;
                            } else {
                                actHistoryList[i].hideActivity = false;
                            }
                            if (lastGroupingKey && lastGroupingKey == actHistoryList[i].groupingUniqueKey) {
                                actHistoryList[i]["headerMonth"] = '';
                                actHistoryList[i]["headerYear"] = '';
                            } else {
                                actHistoryList[i] = this.setYearMonth(actHistoryList[i]);
                                lastGroupingKey = actHistoryList[i].groupingUniqueKey;
                            }
                        }
                        component.set("v.activityHistoryListToDisplay", actHistoryList);
                        component.set("v.activityHistoryList", actHistoryList);
                        component.set("v.activityHistoryDisplaySize", (component.get("v.activityHistoryDisplaySize") + 1));
                    } else {
                        openActList.push(newActivity);
                        openActList = helper.sortActvities(component, helper, openActList);
                        component.set("v.activityListToDisplay", openActList);
                        component.set("v.openActivityList", openActList);
                        component.set("v.openActivityDisplaySize", (component.get("v.openActivityDisplaySize") + 1));
                    }
                    //show Expand icon if already expanded
                    if (component.get("v.expandCollapse")) {
                        var expandIcon;
                        var collapseIcon;
                        var recId = component.get("v.recordId");
                        var sizeDisplayed = component.get("v.activityListToDisplay").length - 1;
                        var historySizeDisplayed = component.get("v.activityHistoryListToDisplay").length;
                        setTimeout(function () {
                            if (newActivity.isPastActivity) {
                                for (var i = 0; i < historySizeDisplayed; i++) {
                                    document.getElementById('expandIcon__His' + i + recId).className = 'slds-hide';
                                    document.getElementById('collapseIcon__His' + i + recId).className = '';
                                }
                            } else {
                                document.getElementById('expandIcon__' + sizeDisplayed + recId).className = 'slds-hide';
                                document.getElementById('collapseIcon__' + sizeDisplayed + recId).className = '';
                            }
                        }, "10");

                    }

                }//show error on timeline
                else {
                    var message;
                    var errors = response.getError();
                    if (errors && errors.length > 0) {
                        message = errors[0].message;
                    }
                    component.set("v.errorMessage", message);
                    component.set("v.showErrorMessage", true);
                }
            });
            //Enqueue Action getActivities
            $A.enqueueAction(getActivities);
        }

    },
    changeDateRangeHelper: function (component, event, helper) {
        var dateRange = event.currentTarget.value;//component.get("v.dateRangeFilter");
        component.set("v.dateRangeFilter", dateRange);
        if (dateRange != "all") {
            var compareToDate = new Date();
            compareToDate.setDate(compareToDate.getDate() + parseInt(dateRange));
            compareToDate = compareToDate.toISOString();
            compareToDate = new Date(compareToDate).toLocaleString("en-za", { timeZone: $A.get("$Locale.timezone") })
            compareToDate = compareToDate.split(",")[0];
            component.set("v.compareToDate", compareToDate);

        } else {
            component.set("v.compareToDate", "all");
        }
    },

    expandSingleHelper: function (component, event, helper) {

        var recId = component.get("v.recordId");
        var currentIndex = event.currentTarget.id;
        var activityType = currentIndex.split("#");
        var compactLayout;
        var expandIcon;
        var collapseIcon;
        //If clicked event is from past activity it will contain index#His as id
        if (activityType.length > 1) {
            compactLayout = document.getElementById('compactDiv__His' + activityType[0] + recId);
            expandIcon = document.getElementById('expandIcon__His' + activityType[0] + recId);
            collapseIcon = document.getElementById('collapseIcon__His' + activityType[0] + recId);
        }//else for open activities it will contatin only index
        else {
            compactLayout = document.getElementById('compactDiv__' + currentIndex + recId);
            expandIcon = document.getElementById('expandIcon__' + currentIndex + recId);
            collapseIcon = document.getElementById('collapseIcon__' + currentIndex + recId);
        }

        if (compactLayout.className == 'slds-hide') {
            compactLayout.className = '';
        } else {
            compactLayout.className = 'slds-hide';
        }

        if (collapseIcon.className == 'slds-hide') {
            collapseIcon.className = '';
        } else {
            collapseIcon.className = 'slds-hide';
        }

        if (expandIcon.className == 'slds-hide') {
            expandIcon.className = '';
        } else {
            expandIcon.className = 'slds-hide';
        }
    },
    loadMoreActivityHelper: function (component, event, helper, listActivitiesToLoad, listType) {
        this.toggleLoadMoreSpinner(component);
        var pastActivitiesToLoad = 0;
        var openActivitiesToLoad = 0;
        if (listType === 'past') {
            pastActivitiesToLoad = listActivitiesToLoad;
        } else {
            openActivitiesToLoad = listActivitiesToLoad;
        }
        var listIds = component.get("v.setOfLoadedActivities");
        console.log('Existing listIds = ' + JSON.stringify(listIds));
        //Date range filter
        var dateRangeFilter = component.get("v.dateRangeFilter");

        //To store all open activities in array
        var listActivity = [];
        //get action for controller method getActivityList to get complete wrapper list
        var getActivities = component.get("c.getActivityList");
        var whereQueryString = component.get("v.filterCondition");
        var whereQueryStringTask = component.get("v.filterConditionTask");
        var whereQueryStringEvent = component.get("v.filterConditionEvent");
        if (!whereQueryString) {
            whereQueryString = '';
        }
        if (!whereQueryStringTask) {
            whereQueryStringTask = '';
        }
        if (!whereQueryStringEvent) {
            whereQueryStringEvent = '';
        }
        getActivities.setParams({
            objectId: component.get("v.recordId"),
            //open activities is always fixed to 8
            openActivitiesToLoad: JSON.stringify(openActivitiesToLoad),
            //donot load past activities on show more
            pastActivitiesToLoad: JSON.stringify(pastActivitiesToLoad),
            listRecordId: listIds,
            whereQueryString: whereQueryString,
            whereQueryStringTask: whereQueryStringTask,
            filterRange: dateRangeFilter,
            whereQueryStringEvent: whereQueryStringEvent
        });


        //Define call back to be executed after apex function is called
        getActivities.setCallback(this, function (response) {
            var state = response.getState();

            if (state === "SUCCESS") {
                //store response
                var returnValue = response.getReturnValue();
                //List of all activities
                var completeList = returnValue;
                //Added by shashank for bug # 00029460 by shashank
                console.log('completeList' + JSON.stringify(completeList));
                var existingList;
                if (listType === 'past') {
                    if (completeList.length < listActivitiesToLoad) {
                        component.set("v.disableLoadMorePast", true);
                    } else {
                        component.set("v.disableLoadMorePast", false);
                    }
                    existingList = component.get("v.activityHistoryList");
                    listActivity = existingList.concat(completeList);
                } else {
                    if (completeList.length < listActivitiesToLoad) {
                        component.set("v.disableShowMoreOpen", true);

                    } else {
                        component.set("v.disableShowMoreOpen", false);
                    }
                    existingList = component.get("v.openActivityList");
                    listActivity = existingList.concat(completeList);
                }
                listActivity = helper.sortActvities(component, helper, listActivity);
                let lastGroupingKey;
                //Iterate on all activities to create past and open activity list
                for (var i = 0; i < listActivity.length; i++) {
                    let recordId = listActivity[i]["recordId"] || listActivity[i]["objActHistory"]["Id"];
                    var newWhoMapForComponent = [];
                    var newWhatMapForComponent = [];
                    var newEmailReceipientMapForComponent = [];
                    if (!listIds.includes(recordId)) {
                        listIds.push(recordId);
                        var whoIdToNameFromController = listActivity[i]["mapHeaderWhoIdToName"];
                        var whatIdToNameFromController = listActivity[i]["mapHeaderWhatIdToName"];
                        var EmailReceipientIdToNameFromController = listActivity[i]["mapHeaderEmailReceipientIdToName"];
                        for (var key in whoIdToNameFromController) {
                            newWhoMapForComponent.push({ value: whoIdToNameFromController[key], key: key });
                        }
                        for (var key in whatIdToNameFromController) {
                            newWhatMapForComponent.push({ value: whatIdToNameFromController[key], key: key });
                        }
                        for (var key in EmailReceipientIdToNameFromController) {
                            newEmailReceipientMapForComponent.push({ value: EmailReceipientIdToNameFromController[key], key: key });
                        }
                    } else {
                        newWhoMapForComponent = listActivity[i]["mapHeaderWhoIdToName"];
                        newWhatMapForComponent = listActivity[i]["mapHeaderWhatIdToName"];
                        newEmailReceipientMapForComponent = listActivity[i]["mapHeaderEmailReceipientIdToName"];
                    }

                    if (listType == 'past') {
                        let collapsedSections = component.get("v.collapsedGroups");
                        if (collapsedSections.includes(listActivity[i].groupingUniqueKey)) {
                            listActivity[i].hideActivity = true;
                        } else {
                            listActivity[i].hideActivity = false;
                        }
                        if (lastGroupingKey && lastGroupingKey == listActivity[i].groupingUniqueKey) {
                            listActivity[i]["headerMonth"] = '';
                            listActivity[i]["headerYear"] = '';
                        } else {
                            listActivity[i] = this.setYearMonth(listActivity[i]);
                            lastGroupingKey = listActivity[i].groupingUniqueKey;
                        }
                    }
                    listActivity[i]["mapHeaderWhoIdToName"] = newWhoMapForComponent;
                    listActivity[i]["mapHeaderWhatIdToName"] = newWhatMapForComponent;
                    listActivity[i]["mapHeaderEmailReceipientIdToName"] = newEmailReceipientMapForComponent;
                }
                console.log('listActivity after load more' + JSON.stringify(listActivity));
                if (listType == 'past') {
                    component.set("v.activityHistoryListToDisplay", listActivity);
                    component.set("v.activityHistoryList", listActivity);
                } else {
                    component.set("v.activityListToDisplay", listActivity);
                    component.set("v.openActivityList", listActivity);
                }
                component.set("v.setOfLoadedActivities", listIds);
                component.set("v.isLoadingInProgress", false);
                this.toggleLoadMoreSpinner(component);
            }//show error on timeline
            else {
                var message;
                var errors = response.getError();
                if (errors && errors.length > 0) {
                    message = errors[0].message;
                }
                component.set("v.errorMessage", message);
                component.set("v.showErrorMessage", true);
                helper.toggleSpinner(component);
                this.toggleLoadMoreSpinner(component);
            }

        });

        //Enqueue Action getActivities
        $A.enqueueAction(getActivities);

    },
    loadActivities: function (component, event, helper) {

        //To store all past activities in array
        var listPastActivity = [];

        //To store all open activities in array
        var listOpenActivity = [];

        //List of id for all activities shown on component
        var listIds = [];

        //get action for controller method getActivityList to get complete wrapper list
        var getActivities = component.get("c.getActivityList");

        //set size to be displayed for open activity to default value of 2
        component.set("v.openActivityDisplaySize", 2);
        //set size to be displayed for open activity to default value of 2
        component.set("v.activityHistoryDisplaySize", 8);

        var whereQueryString = component.get("v.filterCondition");
        var whereQueryStringTask = component.get("v.filterConditionTask");
        var whereQueryStringEvent = component.get("v.filterConditionEvent");
        if (!whereQueryString) {
            whereQueryString = '';
        }
        if (!whereQueryStringTask) {
            whereQueryStringTask = '';
        }
        if (!whereQueryStringEvent) {
            whereQueryStringEvent = '';
        }
        //Date range filter
        var dateRangeFilter = component.get("v.dateRangeFilter");

        //set size to be displayed for closed activity to default value of 8
        //component.set("v.activityHistoryDisplaySize",8);
        //set current record id as a parameter
        getActivities.setParams({
            objectId: component.get("v.recordId"),
            openActivitiesToLoad: JSON.stringify(component.get("v.openActivityDisplaySize")),
            pastActivitiesToLoad: JSON.stringify(component.get("v.activityHistoryDisplaySize")),
            whereQueryString: whereQueryString,
            whereQueryStringTask: whereQueryStringTask,
            filterRange: dateRangeFilter,
            whereQueryStringEvent: whereQueryStringEvent
        });

        //Define call back to be executed after apex function is called
        getActivities.setCallback(this, function (response) {
            var state = response.getState();

            if (state === "SUCCESS") {
                //store response
                var returnValue = response.getReturnValue();
                console.log('activityLst -> ' + JSON.stringify(returnValue));
                //List of all activities
                var completeList = returnValue;
                let lastGroupingKey;
                //Added by shashank for bug # 00029460 by shashank
                helper.sortActvities(component, helper, completeList);
                /*sortByKey(completeList, 'groupingUniqueKey');
                function sortByKey(array, key) {
                    return array.sort(function (a, b) {
                        var x = a[key]; var y = b[key];
                        return ((x > y) ? -1 : ((x < y) ? 1 : 0));
                    });
                }*/


                //Iterate on all activities to create past and open activity list
                for (var i = 0; i < completeList.length; i++) {

                    var whoIdToNameFromController = completeList[i]["mapHeaderWhoIdToName"];
                    var whatIdToNameFromController = completeList[i]["mapHeaderWhatIdToName"];
                    var EmailReceipientIdToNameFromController = completeList[i]["mapHeaderEmailReceipientIdToName"];
                    var newWhoMapForComponent = [];
                    var newWhatMapForComponent = [];
                    var newEmailReceipientMapForComponent = [];

                    if (completeList[i].isPastActivity) {
                        let collapsedSections = component.get("v.collapsedGroups");
                        if (collapsedSections.includes(completeList[i].groupingUniqueKey)) {
                            completeList[i].hideActivity = true;
                        } else {
                            completeList[i].hideActivity = false;
                        }
                        if (lastGroupingKey && lastGroupingKey == completeList[i].groupingUniqueKey) {
                            completeList[i]["headerMonth"] = '';
                            completeList[i]["headerYear"] = '';
                        } else {
                            completeList[i] = this.setYearMonth(completeList[i]);
                            lastGroupingKey = completeList[i].groupingUniqueKey;
                        }
                        listPastActivity.push(completeList[i]);

                        if (completeList[i]["activityType"] != 'email' && completeList[i]["activityType"] != 'list_email') {
                            listIds.push(completeList[i]["recordId"]);
                        } else {
                            listIds.push(completeList[i]["objActHistory"]["Id"]);
                            listIds.push(completeList[i]["recordId"]);
                        }

                    } else {
                        listOpenActivity.push(completeList[i]);
                        listIds.push(completeList[i]["recordId"]);
                    }

                    for (var key in whoIdToNameFromController) {
                        newWhoMapForComponent.push({ value: whoIdToNameFromController[key], key: key });
                    }
                    for (var key in whatIdToNameFromController) {
                        newWhatMapForComponent.push({ value: whatIdToNameFromController[key], key: key });
                    }
                    for (var key in EmailReceipientIdToNameFromController) {
                        newEmailReceipientMapForComponent.push({ value: EmailReceipientIdToNameFromController[key], key: key });
                    }

                    completeList[i]["mapHeaderWhoIdToName"] = newWhoMapForComponent;
                    completeList[i]["mapHeaderWhatIdToName"] = newWhatMapForComponent;
                    completeList[i]["mapHeaderEmailReceipientIdToName"] = newEmailReceipientMapForComponent;
                }
                //Set past and open activity list
                component.set("v.activityHistoryList", listPastActivity);
                component.set("v.openActivityList", listOpenActivity);
                if (listOpenActivity.length < 2) {
                    component.set("v.disableShowMoreOpen", true);
                } else {
                    component.set("v.disableShowMoreOpen", false);
                }

                if (listPastActivity.length < component.get("v.activityHistoryDisplaySize")) {
                    component.set("v.disableLoadMorePast", true);
                } else {
                    component.set("v.disableLoadMorePast", false);
                }
                component.set("v.setOfLoadedActivities", listIds);
                if (component.get("v.isLoadEvent")) {
                    //Enqueue Action after getActivities function completes execution
                    $A.enqueueAction(getCompactLayoutMap);
                } else {
                    component.set("v.activityHistoryListToDisplay", listPastActivity);
                    component.set("v.activityListToDisplay", listOpenActivity);
                    helper.hideSpinner(component);
                }
                console.log('listPastActivity ' + JSON.stringify(listPastActivity));

            }//show error on timeline
            else {
                var message;
                var errors = response.getError();
                if (errors && errors.length > 0) {
                    message = errors[0].message;
                }
                component.set("v.errorMessage", message);
                component.set("v.showErrorMessage", true);
                helper.hideSpinner(component);

            }
            this.hideButtonSpinner(component);
            $(document).off("mouseup");
            /**********************************************/
            $(document).on("mouseup", function (e) {
                var recId = component.get("v.recordId");
                var container = $("#filterIcon" + recId);
                var button = $("#button_refresh" + recId);

                // if the target of the click isn't the container nor a descendant of the container
                if (component.get("v.isFilterClicked")) {
                    if (!container.is(e.target) && container.has(e.target).length === 0 && container.css('display') == "block") {
                        if (!button.is(e.target) && button.has(e.target).length === 0 && button.css('display') == "block")
                            helper.toggleFilterListHelper(component, event);
                    }
                }

            });

            /*************************************/




        });

        //Enqueue Action getActivities
        $A.enqueueAction(getActivities);
        //get action for controller method createMapObjectToRecordType to create object name to recordtype map
        var getCompactLayoutMap = component.get("c.createMapObjectToRecordType");

        //define actions to be performed in call back of getCompactLayoutMap action
        getCompactLayoutMap.setCallback(this, function (response) {
            var state = response.getState();
            console.log('createMapObjectToRecordType state' + state);
            if (state === "SUCCESS") {
                //Set mapObjectToLayout attribute on Lightning component
                component.set("v.mapObjectToLayout", response.getReturnValue());
                component.set("v.activityHistoryListToDisplay", listPastActivity);
                component.set("v.activityListToDisplay", listOpenActivity);
                // helper.setShowMoreButtonPosition(component);
                helper.toggleSpinner(component);

            }

        });
    },
    //Added by shashank for Mobile to make code reusable in helper
    handleExpandCollapse: function (component, event, helper) {
        var isExpanded = component.get("v.expandCollapse");
        if (isExpanded) {
            component.set("v.expandCollapse", false);
            helper.collapseAllIcons(component);
        } else {
            component.set("v.expandCollapse", true);
            helper.expandAllIcons(component);
        }
    },
    //Set month and year to display on header
    setYearMonth: function (listItem) {
        let groupingId = listItem.groupingUniqueKey;
        if (groupingId) {
            var d = new Date();
            let currentMonth = parseInt(d.getMonth());
            let currentYear = parseInt(d.getFullYear());
            let activityYear = parseInt(groupingId.substring(0, 4));
            listItem['headerYear'] = activityYear;
            let monthId = groupingId.substring(4, 6);
            listItem['headerMonthText'] = this.findDateDifference(activityYear, parseInt(monthId), currentMonth + 1, currentYear);
            var months = [
                { monthId: "01", monthName: "January" },
                { monthId: "02", monthName: "February" },
                { monthId: "03", monthName: "March" },
                { monthId: "04", monthName: "April" },
                { monthId: "05", monthName: "May" },
                { monthId: "06", monthName: "June" },
                { monthId: "07", monthName: "July" },
                { monthId: "08", monthName: "August" },
                { monthId: "09", monthName: "September" },
                { monthId: "10", monthName: "October" },
                { monthId: "11", monthName: "November" },
                { monthId: "12", monthName: "December" }
            ];
            let monthObj = months.find(o => o.monthId === monthId);
            listItem['headerMonth'] = monthObj.monthName;
        } else {
            listItem['headerMonth'] = '';
            listItem['headerYear'] = '';
        }

        return listItem;
    },
    findDateDifference: function (activityYear, monthId, currentMonth, currentYear) {
        let activityType = '';
        if (activityYear == currentYear) {
            if (monthId == currentMonth) {
                activityType = 'This Month';
            } else if (currentMonth - monthId == 1) {
                activityType = 'Last Month';
            } else {
                activityType = currentMonth - monthId + ' Months Ago'
            }
        } else if (currentYear - activityYear == 1) {
            activityType = 'Last Year';
        } else if (currentYear - activityYear > 1) {
            activityType = currentYear - activityYear + ' Years Ago';
        }
        return activityType;
    },
    lazyLoadHelper: function (component, event) {

        var el = component.find("lazyLoad");// document.getElementById("lazyLoad");
        var rect;
        if (el && el.getElement() != null) {
            rect = el.getElement().getBoundingClientRect();
            var elemTop = rect.top;
            var elemBottom = rect.bottom;
            var isVisible = (elemTop >=0) && (elemBottom <= window.innerHeight);
            console.log('elemTop'+elemTop+elemBottom+' elemBottom'+' -- window'+window.innerHeight);
            if (isVisible && !component.get("v.isLoadingInProgress") && !component.get("v.disableLoadMorePast") && component.get("v.maxScrollatOnce") < 3) {
                component.set("v.isLoadingInProgress", true);
                this.loadMoreActivityHelper(component, event, this, 8, 'past');
                var displayedSize = component.get("v.activityHistoryDisplaySize");
                displayedSize = 8 + displayedSize;
                component.set("v.activityHistoryDisplaySize", displayedSize);
                component.set("v.maxScrollatOnce", component.get("v.maxScrollatOnce") + 1);

            }
        }
    },
    fetchInitFilter: function (component, event, helper) {
        var action = component.get("c.getFiltersOnLoad");
        action.setCallback(this, function (response) {
            var state = response.getState();
            // console.log('filter result' + JSON.stringify(response.getReturnValue()));
            if (state === "SUCCESS") {
                var result = response.getReturnValue();
                let at_Setting = result.split(';');
                component.set("v.dateRangeFilter", at_Setting[0]);
                component.set("v.ownerFilter", at_Setting[1]);
                if (at_Setting[2] != '' && at_Setting[2] != undefined) {
                    component.set("v.typesToFilter", (at_Setting[2]).split(','));
                }
                let typeFilterList = component.get("v.typeFilterList");
                typeFilterList.forEach(item => {
                    item.checked = (component.get("v.typesToFilter").includes('all') ||
                        component.get("v.typesToFilter").includes(item.value));
                });
                component.set("v.typeFilterList", typeFilterList);
                if (at_Setting.filter(val => val == 'all').length == 3) {
                    component.set("v.disablefilterRestore", true);
                    component.set("v.isFilterApplied", false);
                    this.loadActivities(component, event, helper);
                } else {
                    this.applyFilterHelper(component, event, helper, null, false);
                }
            } else if (state === "ERROR") {
                var errors = response.getError();
                if (errors) {
                    if (errors[0] && errors[0].message) {
                        console.log("Error message: " +
                            errors[0].message);
                        helper.showToast(errors[0].message, 'Error!', 'error');
                    }
                }
            }
        });
        $A.enqueueAction(action);
    },
    handleFilterSaveOrReset: function (component, event, helper, opType) {
        let values;
        if (opType == 'Save') {
            values = component.get("v.dateRangeFilter") + ';' + component.get("v.ownerFilter") + ';' + component.get("v.typesToFilter").join(',');
        } else if (opType == 'Reset') {
            values = 'all;all;all';
            component.set("v.dateRangeFilter", 'all');
            component.set("v.ownerFilter", 'all');
            component.set("v.typesToFilter", ['all']);
            let typeFilterList = component.get("v.typeFilterList");
            typeFilterList.forEach(val => {
                val.checked = true;
            });
            component.set("v.typeFilterList", typeFilterList);
        }
        var action = component.get("c.saveFilters");
        action.setParams({
            at_Setting: values
        });
        action.setCallback(this, function (response) {
            var state = response.getState();
            if (state === "SUCCESS") {
                if (opType == 'Reset') {
                    component.set("v.disablefilterRestore", true);
                    component.set("v.isFilterApplied", false);
                } else {
                    component.set("v.disablefilterRestore", false);
                    component.set("v.isFilterApplied", true);
                }
                var result = response.getReturnValue();
                this.applyFilterHelper(component, event, helper, null, true);
                this.toggleFilterListHelper(component, event);
            } else if (state === "ERROR") {
                var errors = response.getError();
                if (errors) {
                    if (errors[0] && errors[0].message) {
                        console.log("Error message: " +
                            errors[0].message);
                        helper.showToast(errors[0].message, 'Error!', 'error');
                    }
                }
            }
        });
        $A.enqueueAction(action);
    },
    closeModelAndUncheck: function (component, event, helper) {
        var taskId = component.get("v.recordIdForAction");
        let activityListToDisplay = component.get("v.activityListToDisplay");
        let index = activityListToDisplay.findIndex(val => val.recordId == taskId);
        if (index > -1) {
            if (component.get("v.isClosedTask")) {
                activityListToDisplay[index]['Status'] = component.get("v.selectedStatus");
            } else {
                activityListToDisplay[index]['Status'] = 'Completed';
            }
        }
        component.set("v.activityListToDisplay", activityListToDisplay);
    },
    handleStatusPopupRedirect: function (component, event, helper, opType) {
        if (component.get("v.isPhoneDevice")) {
            if (opType) {
                var evt = $A.get("e.force:navigateToComponent");
                evt.setParams({
                    componentDef: "c:TaskStatusPicker",
                    componentAttributes: {
                        taskStatusList: component.get("v.taskStatusList"),
                        selectedStatus: component.get("v.selectedStatus")
                    }
                });
                evt.fire();
            }
        } else {
            component.set('v.showStatusPopup', opType);
        }
    },
    sortActvities: function (component, helper, activityList) {
        let d = new Date();
        let currentGroupingKey = d.getFullYear() + (d.getMonth() < 9 ? '0' + (d.getMonth() + 1) : (d.getMonth() + 1));
        sortByKey1(activityList, 'groupingUniqueKey');
        sortByKey(activityList, 'groupingUniqueKey', 'activityDate');
        function sortByKey1(array, key) {
            return array.sort(function (a, b) {
                var x = a[key]; var y = b[key];
                return ((x > y) ? -1 : ((x < y) ? 1 : 0));
            });
        }
        function sortByKey(array, key1, key2) {
            array.sort(function (a, b) {
                var x = a[key1]; var y = b[key1]; var d1 = a[key2]; var d2 = b[key2];
                if (x == y) {
                    if (d1 == undefined) return -1;
                    if (d2 == undefined) return 1;
                    return ((d1 > d2) ? -1 : ((d1 < d2) ? 1 : 0));
                } else {
                    return 0;
                }

            });
            return array;
        };
        return activityList;
    }
})