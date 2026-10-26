({
    handleChange : function(component, event, helper) {
        var selectedValue = event.getSource().get("v.value");
        var optionDiv = component.find("option" + selectedValue);
        $A.util.removeClass(optionDiv, "slds-hide");
        
        // Hide other divs
        var otherOptions = ['1', '2', '3'].filter(function(val) {
            return val !== selectedValue;
        });
        
        otherOptions.forEach(function(val) {
            var otherDiv = component.find("option" + val);
            $A.util.addClass(otherDiv, "slds-hide");
        });
    }
})