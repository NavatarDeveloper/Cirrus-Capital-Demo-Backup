/*
    ** Project: 		ActivityAssociation Version 2.0
    ** Created Date:	30-April-2018
    ** Module: 			Custom Lookup Result
    ** Controller: 		CustomLookupResultController
    ** Description:		Client side controller for Custom Lookup Result component
    ** Developer: 		Rohit Bisht
    ** Last Modified: 	Rohit Bisht (16-May-2018)
*/
({
    selectRecord: function (component, event, helper) {
        // get the selected record from list  
        var getSelectRecord = component.get("v.oRecord");
        var getSelectRecordIcon = component.get("v.IconName");
        // call the event   
        var compEvent = component.getEvent("oSelectedRecordEvent");
        // set the Selected sObject Record to the event attribute.  
        compEvent.setParams({ "recordByEvent": getSelectRecord });
        compEvent.setParams({ "recordIconByEvent": getSelectRecordIcon });
        // fire the event  
        compEvent.fire();
    },
})