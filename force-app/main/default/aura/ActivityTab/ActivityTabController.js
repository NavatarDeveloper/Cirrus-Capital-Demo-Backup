/*
    ** Project: 		ActivityAssociation Version 2.0
    ** Created Date:	13-April-2018
    ** Module: 			Activity Tab
    ** Controller: 		ActivityTabController
    ** Description:		Client side controller for activities tab component
    ** Developer: 		Rohit Bisht
    ** Last Modified: 	Rohit Bisht (16-May-2018)
*/
({
    //Method called on load of activities tab component
    doInit: function (component, event, helper) {
        let device = $A.get("$Browser.formFactor");
        let isPhone = $A.get("$Browser.isPhone");
        let isPhoneDevice = isPhone && device == 'PHONE';
        component.set("v.isPhoneDevice", isPhoneDevice);
        var recId = component.get("v.recordId");
        var objectname = component.get("v.sObjectName");
        //Start: bug no: 00028030 AA 2.5 fixed by Jonson, Getting compify and compact layout type by making on get request.
        var action1 = component.get("c.getLayoutType");
        action1.setCallback(this, function (response) {
            // creating main list of buttons
            var state = response.getState();
            if (state === "SUCCESS") {
                var responseValue = response.getReturnValue();
                component.set("v.displaytype", responseValue);
            } else {
                var message;
                var errors = response.getError();
                if (errors && errors.length > 0) {
                    message = errors[0].message;
                }
            }
        });
        $A.enqueueAction(action1);
        //End

        var action = component.get("c.getLightningActions");
        action.setParams({ "recordId": recId, "sobjectname": objectname });
        action.setCallback(this, function (response) {
            // creating main list of buttons
            var state = response.getState();
            if (state === "SUCCESS") {
                var responseValue = response.getReturnValue();
                //console.log('return-->' + JSON.stringify(responseValue));
                if (component.get("v.isPhoneDevice")) {
                    component.set("v.allButtonsList", responseValue);
                    if (responseValue.length > 0) {
                        component.set("v.firstButton", responseValue[0]);
                        responseValue.shift()
                        component.set("v.dropDownList", responseValue);

                    }
                } else {
                    helper.createJQueryButtons(component, event, helper, responseValue);
                }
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
            }
        });
        $A.enqueueAction(action);
    },
    // AA v2.3 Case No.27255
    associationFunc: function (component, event, helper) {
        var globalId = component.get("v.auraCompId");//get the component id
        var recId = component.get("v.recordId");
        var buttonId = component.get("v.clickedbuttonId");
        if (buttonId != 'dropdown' + recId + globalId) {
            helper.handleAction(component, event, helper);
        }
    },
    handleButtonClick: function (component, event, helper) {
        let clicked = event.getSource().get("v.value");
        let allButtons = component.get("v.allButtonsList");
        let index = allButtons.findIndex(val => val.name == clicked);
        if (index > -1) {
            let button = allButtons[index];
            component.set("v.taskLabel", button.taskLabel);
            component.set("v.eventLabel", button.eventLabel);
            let buttonString = button.label + '¤' + button.recordType + '¤' + button.targetObject + '¤' + clicked;
            component.set("v.clickedbuttonId", buttonString);
            helper.handleAction(component, event, helper);
        }
    }
})