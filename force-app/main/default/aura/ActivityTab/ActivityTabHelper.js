({
    createJQueryButtons: function (component, event, helper, responseValue) {
        var globalId = component.get("v.auraCompId");//get the component id
        var displayButtons = component.get("v.buttonsList");//get the list of buttons.
        var recId = component.get("v.recordId");
        var objectname = component.get("v.sObjectName");

        var buttonFinalWidth = 0;
        var mainMenuList = document.getElementById('mainList' + recId + globalId);
        var isShow = false;
        var ulmenu = document.getElementById('dropdownList' + recId + globalId);
        for (var i = 0; i < responseValue.length; i++) {
            if (i == 0) {
                component.set("v.taskLabel", responseValue[0].taskLabel);
                component.set("v.eventLabel", responseValue[0].eventLabel);
            }
            //Show buttons based on given button list. ~Raghvendra Dated:14-Oct-2019
            if (displayButtons == undefined || displayButtons == '' || displayButtons.includes(responseValue[i].name)) {
                var menuButtons = document.createElement("li");
                // adding label, recordtypeid, targetobject and action name in id attribute
                menuButtons.setAttribute("id", responseValue[i].label + '¤' + responseValue[i].recordType + '¤' + responseValue[i].targetObject + '¤' + responseValue[i].name + '¤' + recId + '¤' + globalId);
                menuButtons.setAttribute("class", "slds-button slds-button--neutral newTabIcon customDropdown" + globalId);
                var buttonLink = document.createElement("a");
                //display new window image on hover
                if (responseValue[i].name == "New_Meeting" || responseValue[i].name == "New_Task_with_Multiple_Associations" || responseValue[i].name == "Log_a_Call_with_Multiple_Associations" || responseValue[i].name == "New_Event_with_Multiple_Associations") {
                    buttonLink.setAttribute("class", "forceActionLink");
                }
                else {
                    buttonLink.setAttribute("class", "forceActionLink newWindowCss");
                }
                var buttonContainer = document.createElement("div");
                buttonContainer.setAttribute("class", "menuList");
                buttonContainer.setAttribute("title", responseValue[i].label);
                buttonContainer.innerHTML = responseValue[i].label;
                buttonLink.appendChild(buttonContainer);
                menuButtons.appendChild(buttonLink);
                mainMenuList.appendChild(menuButtons);
            }
        }
        // creating dropdown menu list of buttons
        var dropdownMenuButtons = document.createElement("li");
        dropdownMenuButtons.setAttribute("class", "slds-button slds-button--neutral dropdownbtn");
        dropdownMenuButtons.setAttribute("id", "dropdown" + recId + globalId);
        //added by shashank for Mobile App
        dropdownMenuButtons.setAttribute("style", component.get("v.isPhoneDevice") ? 'width:auto;' : 'width:30px;' + "cursor:pointer;");
        var dropdownImg = document.createElement("img");
        dropdownImg.setAttribute("src", "/resource/AALex/img/dropdownimg.png");
        dropdownImg.setAttribute("style", component.get("v.isPhoneDevice") ? 'width:15px;' : 'width:60%');
        dropdownMenuButtons.appendChild(dropdownImg);
        mainMenuList.appendChild(dropdownMenuButtons);
        var dropdown = document.getElementById('dropdown' + recId + globalId).offsetWidth;
        buttonFinalWidth = dropdown;
        $(document).ready(function () {
            for (var i = 0; i < responseValue.length; i++) {
                //Show buttons based on given button list. ~Raghvendra Dated:14-Oct-2019
                if (displayButtons == undefined || displayButtons == '' || displayButtons.includes(responseValue[i].name)) {
                    var tempId = responseValue[i].label + '¤' + responseValue[i].recordType + '¤' + responseValue[i].targetObject + '¤' + responseValue[i].name + '¤' + recId + '¤' + globalId;
                    var divWidth = document.getElementById('mainDiv' + recId + globalId).offsetWidth;
                    var buttonWidth = document.getElementById(tempId).offsetWidth;
                    buttonFinalWidth += buttonWidth;
                    if (buttonFinalWidth > divWidth) {
                        document.getElementById(tempId).style.display = 'none';
                        var limenu = document.createElement("li");
                        limenu.setAttribute("class", "slds-dropdown__item customDropdown" + globalId);
                        limenu.setAttribute("id", tempId);
                        var dropdownButtonLink = document.createElement("a");
                        // Condition(New_Meeting) added for Bug fixing (00028972) in Einstein Code V1 By Rahulk (03-07-2020) 
                        if (responseValue[i].name == "New_Task_with_Multiple_Associations" || responseValue[i].name == "Log_a_Call_with_Multiple_Associations" || responseValue[i].name == "New_Meeting" || responseValue[i].name == "New_Event_with_Multiple_Associations") {
                            dropdownButtonLink.setAttribute("class", "actionClass");
                        }
                        else {
                            dropdownButtonLink.setAttribute("class", "actionClass newWindowCss");
                        }
                        dropdownButtonLink.setAttribute("style", "color: rgba(27, 82, 151, 1.0);");
                        dropdownButtonLink.setAttribute("title", responseValue[i].label);
                        var span = document.createElement("span");
                        span.setAttribute("class", "slds-truncate");
                        span.innerHTML = responseValue[i].label;
                        dropdownButtonLink.appendChild(span);
                        limenu.appendChild(dropdownButtonLink);
                        ulmenu.appendChild(limenu);
                    }
                    else {
                        document.getElementById(tempId).style.display = 'block';
                    }
                    document.getElementById('mainList' + recId + globalId).style.width = 'auto';
                }
            }

            if (!document.getElementById('dropdownList' + recId + globalId).hasChildNodes()) {
                var elem = document.querySelector('#dropdown' + recId + globalId);
                elem.parentNode.removeChild(elem);
            }

            // hide/Show list on click of dropdown button
            $("#dropdown" + recId + globalId).click(function () {
                if (isShow) {
                    $("#dropdownList" + recId + globalId).hide();
                    isShow = false;
                }
                else {
                    $("#dropdownList" + recId + globalId).show();
                    isShow = true;
                }
            });
            $(document).mousedown(function (e) {
                setTimeout(function () {
                    var container = $("#dropdown" + recId + globalId);
                    // if the target of the click isn't the container nor a descendant of the container
                    if (!container.is(e.target) && container.has(e.target).length === 0 && container.css('display') != "none") {
                        $("#dropdownList" + recId + globalId).hide();
                        isShow = false;
                    }
                }, 500);
            });

            // on click of button from the list
            $(".customDropdown" + globalId).click(function (event) {
                var clkId = this.id;
                component.set("v.clickedbuttonId", clkId);
                document.getElementById("associationClick" + recId + globalId).click();
            });
            var doc = document.getElementsByClassName('hidetabClass');
            if (doc) {
                doc[0].classList.remove("hidetabClass");
            }
        });

    },
    handleAction: function (component, event, helper) {
        var selected = component.get("v.clickedbuttonId");
        var label = selected.split("¤")[0]; //New Task
        var recordType = selected.split("¤")[1]; //012xxxxxxxxxxxxx
        var targetObject = selected.split("¤")[2]; //Task/Event
        var actionName = selected.split("¤")[3]; //NewTask
        //check if button is New_Task_with_Multiple_Associations OR Log_a_Call_with_Multiple_Associations 
        //Added by shashank for bug # 00029475, New_Meeting was earlier opening task popup
        if (actionName == "New_Event_with_Multiple_Associations" || actionName == 'New_Meeting') {
            let compParams = {
                "label": "New  " + component.get("v.eventLabel"),
                "recordTypeId": recordType,
                "actName": actionName,
                "parentRecordId": component.get("v.recordId"),
                "parentObjectName": component.get("v.sObjectName"),
            };
            let cmpName = "c:MultipleAssociationEventPopup";
            if (component.get("v.isPhoneDevice")) {
                var evt = $A.get("e.force:navigateToComponent");
                evt.setParams({
                    componentDef: cmpName,
                    componentAttributes: compParams
                });
                evt.fire();
            } else {
                $A.createComponent(
                    cmpName, compParams,
                    function (msgBox) {
                        if (component.isValid()) {
                            var targetCmp = component.find('MultipleAssociationModal');
                            var body = targetCmp.get("v.body");
                            body.push(msgBox);
                            targetCmp.set("v.body", body);
                            component.set("v.clickedbuttonId", "");
                        }
                    }
                );
            }
        }
        else if (actionName == "New_Task_with_Multiple_Associations" || actionName == "Log_a_Call_with_Multiple_Associations") {
            let compParams = {
                "label": "New " + component.get("v.taskLabel"),
                "recordTypeId": recordType,
                "actName": actionName,
                "parentRecordId": component.get("v.recordId"),
                "parentObjectName": component.get("v.sObjectName")
            };
            let cmpName = "c:MultipleAssociationPopup";
            if (component.get("v.isPhoneDevice")) {
                var evt = $A.get("e.force:navigateToComponent");
                evt.setParams({
                    componentDef: cmpName,
                    componentAttributes: compParams
                });
                evt.fire();
            } else {
                $A.createComponent(
                    cmpName, compParams,
                    function (msgBox) {
                        if (component.isValid()) {
                            var targetCmp = component.find('MultipleAssociationModal');
                            var body = targetCmp.get("v.body");
                            body.push(msgBox);
                            targetCmp.set("v.body", body);
                            component.set("v.clickedbuttonId", "");
                        }
                    }
                );
            }
        }
        //check if button is standard task/event/log a call
        else {
            var tempUrl = window.location.href;
            // alert(tempUrl);
            var url = tempUrl.split("?")[0];
            var mainUrl = url + "?c__recordtypeid=" + recordType + "&c__sobject=" + targetObject + "&c__actionName=" + actionName + "&c__parentRecordId=" + component.get("v.recordId");
            component.set("v.clickedbuttonId", "");
            //added by shashank for Mobile App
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
                        if (targetObject != '' && recordType != undefined && recordType != '') {
                            // AA v2.4 Summer'19 Fix
                            if (recordType == "012000000000000AAA")
                                recordType = null;
                            var createRecordEvent = $A.get("e.force:createRecord");
                            createRecordEvent.setParams({
                                "entityApiName": targetObject,
                                "defaultFieldValues": myObj,
                                "recordTypeId": recordType
                            });
                            createRecordEvent.fire();
                        }
                    }
                });
                $A.enqueueAction(action);
            }
        }
    }
})