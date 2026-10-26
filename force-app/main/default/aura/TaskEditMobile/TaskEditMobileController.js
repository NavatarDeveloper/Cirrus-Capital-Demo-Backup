/*
    ** Project: 		ActivityAssociation Version 2.0
    ** Created Date:	20-March-2018
    ** Module: 			Task Edit Mobile
    ** Controller: 		TaskEditMobileController
    ** Description:		Client side controller for Task Edit Mobile component
    ** Developer: 		Rohit Bisht
    ** Last Modified: 	Rohit Bisht (16-May-2018)
*/
({
    // on click of cancel button
    cancelDialog : function(component, helper) {
    	var homeEvt = $A.get("e.force:navigateToObjectHome");
        homeEvt.setParams({
            "scope": "Task"
        });
        homeEvt.fire();
	},
     // on click of save button
    handleSaveRecord: function(component, event, helper) {
        debugger;
            component.find("edit").get("e.recordSave").fire();
        var navEvt = $A.get("e.force:navigateToObjectHome");
        navEvt.setParams({
            "scope": "Task"
        });
        navEvt.fire();
    }
})