/*
    ** Project: 		ActivityAssociation Version 2.0
    ** Created Date:	25-April-2018
    ** Module: 			Dynamic Picklist
    ** Controller: 		DynamicPicklistController
    ** Description:		Client side controller for Picklist component
    ** Developer: 		Rohit Bisht
    ** Last Modified: 	Rohit Bisht (16-May-2018)
*/
({
    // method is called onload of this component
    doInit: function(component, event, helper) {
        var map = component.get("v.fieldMap");
        var picklistFieldName = component.get("v.fieldName");
		var isdepentdentfield = component.get("v.isdependent");
        var multiSelectPicklist = component.get("v.multipleSelect");
        var opts = [];
        var allValues = map[picklistFieldName];
        if (allValues != undefined && allValues.length > 0 && multiSelectPicklist == false) {
            opts.push({
                class: "optionClass",
                label: "--None--",
                value: ""
            });
        }
		if(isdepentdentfield == false){
			for (var i = 0; i < allValues.length; i++) {
				opts.push({
					class: "optionClass",
					label: allValues[i],
					value: allValues[i]
				});
			}
             component.set("v.isDependentDisable", false);
        }
        else if(multiSelectPicklist == true){
            opts.push({
                class: "optionClass",
                label: "--None--",
                value: ""
            });
            component.set("v.isDependentDisable", true);
        }
        else{
            component.set("v.isDependentDisable", true); 
        }
        if(component.get("v.multipleSelect") == true && component.get("v.readonly") == false){
            component.find("DynamicPicklist").set("v.options", opts);
        }
        else{
            component.set("v.Options", opts);
        }
    },
    
    // method calls when picklist value is changed
    onPicklistChange: function(component, event, helper) {
        // get the value of select option
        var picklistFieldName = component.get("v.fieldName");
        var pickvalue = event.getSource().get("v.value");
        component.set("v.value", pickvalue);
        if(component.get("v.required") == true && pickvalue == ""){
            component.set("v.errorMessage", true);
            $A.util.addClass(component.find("errorBorder"), "errorBdr");
        }else{
            component.set("v.errorMessage", false);
            $A.util.removeClass(component.find("errorBorder"), "errorBdr");
        }
        var compEvent = component.getEvent("picklistEvent");
        compEvent.setParams({"selectedValue" : pickvalue+'¤¤'+picklistFieldName });
        compEvent.fire();
    },
    
    //method calls from the parent component when controlling picklist value is changed
    doAction : function(component, event) {
        var isdependentfield = component.get("v.isdependent");
        var multiSelectPicklist = component.get("v.multipleSelect");
        var params = event.getParam('arguments');
        var opts = [];
        if (params) {
            var param = params.controllingFieldValue;
        }
        if(isdependentfield == true){	
            if(param.split("¤¤")[0] == ""){
                opts.push({
                    class: "optionClass",
                    label: "--None--",
                    value: ""
                });
                component.set("v.isDependentDisable", true);
            }
            else{
                var map = component.get("v.controllerVSdependent");
                var allValues = map[param];
                if(allValues && allValues.length == 0){
                    opts.push({
                        class: "optionClass",
                        label: "--None--",
                        value: ""
                    });
                    component.set("v.isDependentDisable", true);
                }
                else if(allValues && multiSelectPicklist == true){
                    for (var i = 0; i < allValues.length; i++) {
                        opts.push({
                            class: "optionClass",
                            label: allValues[i],
                            value: allValues[i]
                        });
                    }
                    component.set("v.isDependentDisable", false);
                }
                else{
                    opts.push({
                        class: "optionClass",
                        label: "--None--",
                        value: ""
                    });
                    if(allValues){
                        for (var i = 0; i < allValues.length; i++) {
                            opts.push({
                                class: "optionClass",
                                label: allValues[i],
                                value: allValues[i]
                            });
                        }
                    }
                    component.set("v.isDependentDisable", false);
                }        
            }
        }
		if(component.get("v.multipleSelect") == true && component.get("v.readonly") == false){
			component.find("DynamicPicklist").set("v.options", opts);
		}
		else{
			component.set("v.Options", opts);
		}
    },
})